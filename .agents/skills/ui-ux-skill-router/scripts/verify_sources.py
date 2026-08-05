#!/usr/bin/env python3
"""Verify the local source files used by the UI/UX Skill router.

This script does not activate a Skill. It verifies that the files an agent
claims to have used exist, can be read, and have reproducible hashes.
"""

from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
from typing import Iterable


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def describe(path: Path, root: Path) -> dict[str, object]:
    relative = str(path.relative_to(root)) if path.is_relative_to(root) else str(path)
    if not path.is_file():
        return {"status": "missing", "path": relative}

    text = path.read_text(encoding="utf-8")
    return {
        "status": "read",
        "path": relative,
        "bytes": path.stat().st_size,
        "lines": len(text.splitlines()),
        "sha256": sha256(path),
    }


def iter_paths(
    root: Path,
    skills: Iterable[str],
    files: Iterable[str],
    skill_root: Path | None = None,
) -> list[Path]:
    paths: list[Path] = []
    resolved_skill_root = skill_root or (root / ".agents" / "skills")
    for skill in skills:
        paths.append(resolved_skill_root / skill / "SKILL.md")
    for file_path in files:
        candidate = Path(file_path)
        paths.append(candidate if candidate.is_absolute() else root / candidate)
    return paths


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify UI/UX Skill source evidence")
    parser.add_argument("--root", type=Path, default=Path.cwd(), help="Workspace root")
    parser.add_argument("--skills", nargs="*", default=[], help="Skill names to verify")
    parser.add_argument(
        "--skill-root",
        type=Path,
        default=None,
        help="Directory containing Skill folders; defaults to <root>/.agents/skills",
    )
    parser.add_argument("--files", nargs="*", default=[], help="Additional files to verify")
    parser.add_argument("--json", action="store_true", help="Output JSON")
    args = parser.parse_args()

    root = args.root.resolve()
    skill_root = args.skill_root
    if skill_root is not None:
        skill_root = skill_root if skill_root.is_absolute() else root / skill_root
        skill_root = skill_root.resolve()
    paths = iter_paths(root, args.skills, args.files, skill_root)
    if not paths:
        parser.error("provide at least one value through --skills or --files")

    results = [describe(path.resolve(), root) for path in paths]
    payload = {"root": str(root), "results": results}

    if args.json:
        print(json.dumps(payload, ensure_ascii=False, indent=2))
    else:
        print(f"workspace: {root}")
        for item in results:
            if item["status"] == "read":
                print(
                    f"[read] {item['path']} | bytes={item['bytes']} "
                    f"lines={item['lines']} sha256={item['sha256']}"
                )
            else:
                print(f"[missing] {item['path']}")

    return 0 if all(item["status"] == "read" for item in results) else 2


if __name__ == "__main__":
    raise SystemExit(main())
