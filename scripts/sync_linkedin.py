"""Publish the two most recent public posts from Prof. Liu's authorized account."""
import json
import os
from pathlib import Path
import re
import tempfile
from urllib.parse import urlencode
from urllib.request import Request, urlopen


def public_posts(items, author):
    posts = []
    for entry in items:
        if (entry.get("author") != author or entry.get("visibility") != "PUBLIC"
                or entry.get("lifecycleState") != "PUBLISHED"
                or entry.get("distribution", {}).get("feedDistribution") == "NONE"
                or entry.get("adContext") or entry.get("reshareContext")
                or "multiImage" in (entry.get("content") or {})
                or not re.fullmatch(r"urn:li:(share|ugcPost):[0-9]+", entry.get("id", ""))):
            continue
        posts.append(entry["id"])
        if len(posts) == 2:
            break
    return posts


def main():
    author = os.environ["LINKEDIN_PERSON_URN"]
    if not re.fullmatch(r"urn:li:person:[A-Za-z0-9_-]+", author):
        raise SystemExit("Expected the authorized member's person URN.")
    params = urlencode({"q": "author", "author": author, "sortBy": "CREATED", "count": 20})
    request = Request("https://api.linkedin.com/rest/posts?" + params, headers={
        "Authorization": "Bearer " + os.environ["LINKEDIN_ACCESS_TOKEN"],
        "LinkedIn-Version": os.environ.get("LINKEDIN_VERSION", "202606"),
        "X-Restli-Protocol-Version": "2.0.0",
    })
    with urlopen(request, timeout=20) as response:
        posts = public_posts(json.load(response)["elements"], author)
    if not posts:
        raise SystemExit("No eligible posts. Keeping the previous selection.")
    target = Path(__file__).resolve().parents[1] / "assets/data/linkedin.json"
    with tempfile.NamedTemporaryFile("w", dir=target.parent, delete=False, encoding="utf-8") as out:
        json.dump(posts, out, ensure_ascii=False, indent=2)
        out.write("\n")
    temp = Path(out.name)
    temp.chmod(0o644)
    temp.replace(target)


if __name__ == "__main__":
    main()
