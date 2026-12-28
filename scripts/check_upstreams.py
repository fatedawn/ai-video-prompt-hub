#!/usr/bin/env python3
"""Read-only freshness check for registered public GitHub sources (no auth or writes)."""
import argparse
import concurrent.futures
import json
import os
from pathlib import Path
import re
import subprocess

REPO = re.compile(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+\Z")
SHA = re.compile(r"[0-9a-f]{40}\Z")


def check(source):
    repo = source.get("canonical_repo") or source["repo"]
    expected = source.get("head")
    if not REPO.fullmatch(repo):
        return {"repo": source["repo"], "status": "invalid_repository"}
    env = {**os.environ, "GIT_TERMINAL_PROMPT": "0"}
    try:
        result = subprocess.run(["git", "-c", "credential.helper=", "ls-remote", "https://github.com/" + repo + ".git", "HEAD"],
                                env=env, text=True, capture_output=True, timeout=25, check=False)
    except (OSError, subprocess.TimeoutExpired):
        return {"repo": repo, "status": "unavailable"}
    head = next((line.split()[0] for line in result.stdout.splitlines() if line.split() and SHA.fullmatch(line.split()[0])), None)
    if result.returncode or not head:
        return {"repo": repo, "status": "unavailable"}
    return {"repo": repo, "registered_head": expected, "current_head": head,
            "status": "unchanged" if expected == head else "changed" if expected else "newly_available"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--registry", type=Path, default=Path(__file__).resolve().parents[1] / "data" / "agent_registry.json")
    parser.add_argument("--repo", action="append", help="Limit to one or more registered owner/repo names")
    parser.add_argument("--jobs", type=int, default=4)
    args = parser.parse_args()
    data = json.loads(args.registry.read_text(encoding="utf-8"))
    sources = [s for s in data["sources"] if not args.repo or s["repo"] in args.repo or s.get("canonical_repo") in args.repo]
    if not sources:
        parser.error("no registered sources matched")
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, min(args.jobs, 8))) as pool:
        rows = list(pool.map(check, sources))
    print(json.dumps({"checked": len(rows), "sources": rows}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
