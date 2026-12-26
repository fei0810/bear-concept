#!/usr/bin/env python3
"""Zero-dependency offline smoke test suite for bear-concept."""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent


def test_skill_protocol_and_frontmatter() -> None:
    skill_md = REPO_ROOT / "skills/bear-concept/SKILL.md"
    txt = skill_md.read_text(encoding="utf-8")
    fm = re.match(r"^---\r?\n(.*?)\r?\n---", txt, re.S)
    assert fm is not None, "Missing YAML frontmatter"
    assert len(fm.group(0)) < 480, f"Frontmatter too long: {len(fm.group(0))} >= 480"

    # Required 4-way dispatch, 3 hard gates, playbook out-of-tree contract, and blacklist terms
    required_anchors = [
        "`Bypass`",
        "`Playbook Ops`",
        "`Compile`",
        "`Lens`",
        "`Act`",
        "Scalpel Gate",
        "Platitude Blacklist",
        "Topological Isomorphism & Overkill Gate",
        "Mask-the-Jargon Gate",
        "<!-- playbook-schema: v1 -->",
        "DSH_AGENTS_HOME",
        "~/.agents/user-data/bear-concept/playbook.md",
    ]
    for anc in required_anchors:
        assert anc in txt, f"SKILL.md missing required protocol anchor: {anc}"

    for platitude in ("系统思维", "熵增", "闭环", "赋能", "顶层设计", "鲁棒性", "模块化"):
        assert platitude in txt, f"Platitude Blacklist missing '{platitude}'"
    for metaphor in ("量子纠缠", "薛定谔", "蝴蝶效应"):
        assert metaphor in txt, f"Banned literary metaphor missing '{metaphor}'"


def test_eval_suite_and_dist_package() -> None:
    cases_txt = (REPO_ROOT / "evals/cases.md").read_text(encoding="utf-8")
    ids = set(re.findall(r"\|\s*([RBES]\d{2})\s*\|", cases_txt))
    assert len(ids) == 32, f"Expected 32 eval case IDs in evals/cases.md, found {len(ids)}: {sorted(ids)}"

    dist_pkg = REPO_ROOT / "dist/bear-concept.skill"
    assert dist_pkg.is_file(), "dist/bear-concept.skill missing (run install_offline.py --pack-dist)"
    with zipfile.ZipFile(dist_pkg, "r") as zf:
        names = zf.namelist()
        assert "bear-concept/SKILL.md" in names and "bear-concept/LICENSE" in names, names
        for n in names:
            assert not n.startswith("/") and ".." not in n, f"Unsafe zip member path: {n}"


def test_isolated_installer_lifecycle() -> None:
    installer = REPO_ROOT / "install_offline.py"
    with tempfile.TemporaryDirectory(prefix="bear-concept-smoke-") as td:
        root = Path(td)
        env = dict(os.environ)
        env["PYTHONDONTWRITEBYTECODE"] = "1"
        env["DSH_AGENTS_HOME"] = str(root / "dsh_agents")
        env["CLAUDE_CONFIG_DIR"] = str(root / "claude_cfg")
        env["CODEX_HOME"] = str(root / "codex_home")

        # Simulate a stale symlink in ~/.agents/skills/bear-concept -> must be cleanly replaced with real copy!
        stale_target = root / "stale_downloads_dir"
        stale_target.mkdir(parents=True)
        (stale_target / "SKILL.md").write_text("stale", encoding="utf-8")
        dsh_skills = Path(env["DSH_AGENTS_HOME"]) / "skills"
        dsh_skills.mkdir(parents=True)
        os.symlink(stale_target, dsh_skills / "bear-concept")

        p_ver_stale = subprocess.run([sys.executable, "-B", str(installer), "--verify-only"], cwd=str(REPO_ROOT), env=env, capture_output=True, text=True)
        assert p_ver_stale.returncode != 0 and "SYMLINK-DRIFT" in p_ver_stale.stdout, p_ver_stale.stdout

        p_inst = subprocess.run([sys.executable, "-B", str(installer)], cwd=str(REPO_ROOT), env=env, capture_output=True, text=True)
        assert p_inst.returncode == 0, f"install failed: {p_inst.stdout} {p_inst.stderr}"
        assert not (dsh_skills / "bear-concept").is_symlink(), "Symlink was not replaced by atomic directory copy!"
        assert (stale_target / "SKILL.md").read_text(encoding="utf-8") == "stale", "Original symlink target was mutated!"

        p_ver = subprocess.run([sys.executable, "-B", str(installer), "--verify-only"], cwd=str(REPO_ROOT), env=env, capture_output=True, text=True)
        assert p_ver.returncode == 0, f"verify-only failed: {p_ver.stdout} {p_ver.stderr}"

        p_un = subprocess.run([sys.executable, "-B", str(installer), "--uninstall"], cwd=str(REPO_ROOT), env=env, capture_output=True, text=True)
        assert p_un.returncode == 0
        for sub in ("dsh_agents", "claude_cfg", "codex_home"):
            assert not (root / sub / "skills/bear-concept").exists()


def main() -> int:
    test_skill_protocol_and_frontmatter()
    test_eval_suite_and_dist_package()
    test_isolated_installer_lifecycle()
    ver = json.loads((REPO_ROOT / "plugin.json").read_text(encoding="utf-8"))["version"]
    print(json.dumps({"ok": True, "suite": "bear-concept-smoke", "version": ver}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
