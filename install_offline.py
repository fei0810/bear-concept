#!/usr/bin/env python3
"""Cross-platform offline installer, dist/.skill packager, and integrity check for bear-concept.

Installs `skills/bear-concept` (pure copy, replacing any stale symlinks) to:
  - ~/.agents/skills/bear-concept   (DSH / Antigravity / universal, respects $DSH_AGENTS_HOME)
  - ~/.claude/skills/bear-concept   (Claude Code, respects $CLAUDE_CONFIG_DIR)
  - ~/.codex/skills/bear-concept    (Codex, respects $CODEX_HOME)
Or into a project-scoped workspace via `--workspace <path>`.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import zipfile
from pathlib import Path
from typing import Dict

SKILL_NAME = "bear-concept"
JUNK_NAMES = {"__pycache__", ".DS_Store", ".git", "user-playbook.md", "playbook.md"}
FIXED_ZIP_DT = (2026, 12, 27, 0, 0, 0)


def _ignore_junk(_src: str, names: list[str]) -> list[str]:
    return [n for n in names if n in JUNK_NAMES or n.endswith(".bak.md")]


def _remove_existing(path: Path) -> None:
    if path.is_symlink() or path.is_file():
        path.unlink()
    elif path.exists():
        shutil.rmtree(path)


def _sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        while True:
            chunk = fh.read(65536)
            if not chunk:
                break
            h.update(chunk)
    return h.hexdigest()


def _tree_hashes(root_dir: Path) -> Dict[str, str]:
    out: Dict[str, str] = {}
    for p in sorted(root_dir.rglob("*")):
        rel_parts = p.relative_to(root_dir).parts
        if any(part in JUNK_NAMES or part.endswith(".bak.md") for part in rel_parts):
            continue
        if p.is_file():
            out["/".join(rel_parts)] = _sha256_file(p)
    return out


def resolve_target_roots(workspace: str | None, include_claude: bool, include_codex: bool) -> list[Path]:
    if workspace:
        ws_root = Path(workspace).expanduser().resolve()
        return [ws_root / ".agents" / "skills"]

    agents_home_env = os.environ.get("DSH_AGENTS_HOME", "").strip()
    agents_home = Path(agents_home_env).expanduser() if agents_home_env else Path.home() / ".agents"
    roots = [agents_home / "skills"]
    if include_claude:
        claude_home_env = os.environ.get("CLAUDE_CONFIG_DIR", "").strip()
        claude_home = Path(claude_home_env).expanduser() if claude_home_env else Path.home() / ".claude"
        roots.append(claude_home / "skills")
    if include_codex:
        codex_home_env = os.environ.get("CODEX_HOME", "").strip()
        codex_home = Path(codex_home_env).expanduser() if codex_home_env else Path.home() / ".codex"
        roots.append(codex_home / "skills")
    return roots


def pack_dist_skill(repo_dir: Path) -> Path:
    """Deterministically pack dist/bear-concept.skill from skills/bear-concept/."""
    skill_dir = repo_dir / "skills" / SKILL_NAME
    dist_dir = repo_dir / "dist"
    dist_dir.mkdir(parents=True, exist_ok=True)
    out_zip = dist_dir / f"{SKILL_NAME}.skill"
    tmp_zip = dist_dir / f".{SKILL_NAME}.skill.tmp.{os.getpid()}"
    files = sorted(
        p for p in skill_dir.rglob("*")
        if p.is_file() and not any(part in JUNK_NAMES or part.endswith(".bak.md") for part in p.relative_to(skill_dir).parts)
    )
    with zipfile.ZipFile(tmp_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for f in files:
            arcname = f"{SKILL_NAME}/{'/'.join(f.relative_to(skill_dir).parts)}"
            zi = zipfile.ZipInfo(arcname, date_time=FIXED_ZIP_DT)
            zi.compress_type = zipfile.ZIP_DEFLATED
            zi.external_attr = 0o644 << 16
            zf.writestr(zi, f.read_bytes())
    os.replace(tmp_zip, out_zip)
    return out_zip


def verify_bundle(repo_dir: Path) -> Path:
    skill_dir = repo_dir / "skills" / SKILL_NAME
    required = [
        skill_dir / "LICENSE",
        skill_dir / "SKILL.md",
        skill_dir / "agents" / "openai.yaml",
        skill_dir / "references" / "playbook-protocol.md",
    ]
    for p in required:
        if not p.is_file():
            raise FileNotFoundError(f"Missing required bundle file: {p}")

    root_lic = repo_dir / "LICENSE"
    if not root_lic.is_file():
        raise FileNotFoundError(f"Missing root LICENSE: {root_lic}")
    if _sha256_file(root_lic) != _sha256_file(skill_dir / "LICENSE"):
        raise ValueError("LICENSE drift between repository root and skill bundle.")

    for fn in ("plugin.json", "marketplace.json"):
        root_m = repo_dir / fn
        cc_m = repo_dir / ".claude-plugin" / fn
        if not root_m.is_file() or not cc_m.is_file():
            raise FileNotFoundError(f"Missing manifest pair for {fn}: {root_m} / {cc_m}")
        if json.loads(root_m.read_text("utf-8")) != json.loads(cc_m.read_text("utf-8")):
            raise ValueError(f"Manifest drift between {root_m} and {cc_m}")

    plugin_ver = str(json.loads((repo_dir / "plugin.json").read_text("utf-8")).get("version", "")).strip()
    skill_text = (skill_dir / "SKILL.md").read_text("utf-8")
    fm_m = re.match(r"^---\r?\n(.*?)\r?\n---", skill_text, re.S)
    if not fm_m:
        raise ValueError("SKILL.md missing YAML frontmatter.")
    if len(fm_m.group(0)) >= 480:
        raise ValueError(f"SKILL.md frontmatter exceeds 480-char budget ({len(fm_m.group(0))} chars).")
    ver_m = re.search(r'^\s*version:\s*["\']?([^"\'\r\n]+)["\']?\s*$', fm_m.group(1), re.M)
    skill_ver = ver_m.group(1).strip() if ver_m else ""
    if not (plugin_ver and plugin_ver == skill_ver):
        raise ValueError(f"Version drift across bundle: plugin.json={plugin_ver!r}, SKILL.md={skill_ver!r}")

    dist_pkg = repo_dir / "dist" / f"{SKILL_NAME}.skill"
    if dist_pkg.is_file():
        expected_hashes = _tree_hashes(skill_dir)
        zip_hashes: Dict[str, str] = {}
        prefix = f"{SKILL_NAME}/"
        with zipfile.ZipFile(dist_pkg, "r") as zf:
            for info in zf.infolist():
                if info.is_dir():
                    continue
                if not info.filename.startswith(prefix):
                    raise ValueError(f"Unexpected entry in dist/{SKILL_NAME}.skill: {info.filename}")
                rel = info.filename[len(prefix):]
                zip_hashes[rel] = hashlib.sha256(zf.read(info.filename)).hexdigest()
        if zip_hashes != expected_hashes:
            raise ValueError(
                f"dist/{SKILL_NAME}.skill drifted from skills/{SKILL_NAME}/ (run --pack-dist)."
            )
    return skill_dir


def verify_installed(roots: list[Path], src_dir: Path) -> int:
    expected = _tree_hashes(src_dir)
    ok = True
    for root in roots:
        dst = root / SKILL_NAME
        if dst.is_symlink():
            print(f"[SYMLINK-DRIFT] {dst} is a symlink (-> {os.readlink(dst)}); run install_offline.py to replace with verified copy.")
            ok = False
            continue
        if not (dst / "SKILL.md").is_file():
            print(f"[MISSING] {dst}")
            ok = False
            continue
        actual = _tree_hashes(dst)
        if actual == expected:
            print(f"[PASS] {dst} ({len(expected)} files SHA-256 verified)")
        else:
            missing = sorted(set(expected) - set(actual))
            extra = sorted(set(actual) - set(expected))
            changed = sorted(k for k in set(expected) & set(actual) if expected[k] != actual[k])
            print(f"[DRIFT] {dst} missing={missing} extra={extra} changed={changed}")
            ok = False
    return 0 if ok else 1


def _install_atomic(src_dir: Path, root: Path, expected: Dict[str, str]) -> Path:
    root.mkdir(parents=True, exist_ok=True)
    dst = root / SKILL_NAME
    staging = root / f".{SKILL_NAME}.staging.{os.getpid()}"
    backup = root / f".{SKILL_NAME}.backup.{os.getpid()}"
    _remove_existing(staging)
    _remove_existing(backup)
    try:
        shutil.copytree(src_dir, staging, symlinks=False, ignore=_ignore_junk)
        if _tree_hashes(staging) != expected:
            raise RuntimeError(f"Post-copy SHA-256 mismatch in staging directory: {staging}")
        had_old = dst.exists() or dst.is_symlink()
        if had_old:
            os.replace(dst, backup)
        try:
            os.replace(staging, dst)
        except Exception:
            if had_old and (backup.exists() or backup.is_symlink()):
                os.replace(backup, dst)
            raise
        _remove_existing(backup)
    finally:
        _remove_existing(staging)
    return dst


def main() -> int:
    parser = argparse.ArgumentParser(description="Offline installer and integrity verifier for bear-concept.")
    parser.add_argument("--workspace", help="Install only into <workspace>/.agents/skills/bear-concept")
    parser.add_argument("--no-claude", action="store_true", help="Skip ~/.claude/skills installation")
    parser.add_argument("--no-codex", action="store_true", help="Skip ~/.codex/skills installation")
    parser.add_argument("--pack-dist", action="store_true", help="Rebuild dist/bear-concept.skill before verifying/installing")
    parser.add_argument("--verify-only", action="store_true", help="Verify bundle and installed copies without modifying host dirs")
    parser.add_argument("--uninstall", action="store_true", help="Remove installed bear-concept copies from target roots")
    args = parser.parse_args()

    repo_dir = Path(__file__).resolve().parent
    if args.pack_dist:
        pkg = pack_dist_skill(repo_dir)
        print(f"[PACKED] {pkg}")

    src_dir = verify_bundle(repo_dir)
    print(f"[OK] Verified bundle: {src_dir}")
    roots = resolve_target_roots(args.workspace, not args.no_claude, not args.no_codex)

    if args.verify_only:
        return verify_installed(roots, src_dir)

    if args.uninstall:
        for r in roots:
            target = r / SKILL_NAME
            if target.exists() or target.is_symlink():
                _remove_existing(target)
                print(f"[REMOVED] {target}")
            else:
                print(f"[SKIP] {target} (not present)")
        return 0

    expected = _tree_hashes(src_dir)
    for r in roots:
        dst = _install_atomic(src_dir, r, expected)
        print(f"[INSTALLED] {dst}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
