#!/usr/bin/env python3
"""Verify the locale contract for static HTML demos.

This is intentionally conservative: it checks the document language and scans
user-facing text/metadata for common English UI words while allowing product
names, people/company names, acronyms, and code-like values.
"""
from __future__ import annotations

import argparse
import re
import sys
from html.parser import HTMLParser
from pathlib import Path


COMMON_ENGLISH_UI = {
    "account", "accounts", "activity", "active", "added", "admin", "all",
    "answer", "at", "behind", "call", "chart", "check", "close", "complete",
    "content", "day", "details", "detected", "download", "draft", "export",
    "filter", "focus", "for", "growth", "healthy", "health", "hours", "item",
    "loaded", "manage", "morning", "next", "notifications", "open", "overview",
    "owner", "plan", "problem", "range", "report", "reports", "review", "risk",
    "save", "saved", "search", "seats", "settings", "show", "stage", "team",
    "today", "tomorrow", "updated", "usage", "view", "watch", "workspace",
    "write", "writing", "yesterday", "your",
}

ALLOWED_WORDS = {
    "AI", "Acme", "Aisha", "ARR", "AS", "Bayside", "Bell", "Cedar", "Chen",
    "Common", "Growth", "Health", "Inkline", "Inc", "JR", "Labs", "MB", "MC",
    "Maya", "Northstar", "Orbit", "Pro", "Q3", "Room", "Shah", "Tara", "TN",
    "UI", "UX", "you", "company", "com",
}


class UserFacingParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.values: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attrs_map = dict(attrs)
        if tag == "meta" and attrs_map.get("name") == "description":
            if attrs_map.get("content"):
                self.values.append(("meta description", attrs_map["content"] or ""))
            return
        for key in ("aria-label", "placeholder", "title", "alt", "data-view-title", "data-view-subtitle"):
            value = attrs_map.get(key)
            if value:
                self.values.append((key, value))

    def handle_data(self, data: str) -> None:
        value = " ".join(data.split())
        if value and not self._is_code_only(value):
            self.values.append(("text", value))

    @staticmethod
    def _is_code_only(value: str) -> bool:
        return bool(re.fullmatch(r"[\d\s$%+?./:,_()\-???????????]+", value))


def find_english(value: str) -> list[str]:
    value = re.sub(r"[\w.+-]+@[\w.-]+", " ", value)
    words = re.findall(r"[A-Za-z]{3,}", value)
    return sorted({word for word in words if word not in ALLOWED_WORDS and word.lower() in COMMON_ENGLISH_UI})


def check_file(path: Path, locale: str) -> list[str]:
    text = path.read_text(encoding="utf-8")
    match = re.search(r"<html\b[^>]*\blang=[\"']([^\"']+)", text, flags=re.I)
    errors: list[str] = []
    if not match:
        errors.append("missing <html lang=...>")
    elif match.group(1) != locale:
        errors.append(f"expected lang={locale!r}, found lang={match.group(1)!r}")

    parser = UserFacingParser()
    parser.feed(text)
    for kind, value in parser.values:
        words = find_english(value)
        if words:
            errors.append(f"{kind}: {value!r} -> English UI words: {', '.join(words)}")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--locale", default="zh-CN")
    parser.add_argument("--files", nargs="+", type=Path, required=True)
    args = parser.parse_args()

    failed = False
    for file in args.files:
        try:
            errors = check_file(file, args.locale)
        except Exception as exc:  # pragma: no cover - CLI error path
            errors = [f"could not read/check file: {exc}"]
        if errors:
            failed = True
            print(f"FAIL {file}")
            for error in errors:
                print(f"  - {error}")
        else:
            print(f"PASS {file} ({args.locale})")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
