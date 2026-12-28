#!/usr/bin/env python3
"""Publish finished pages: python3 scripts/publish.py YYYY-MM-DD /articles/a/ /articles/b/
Takes the paths out of src/data/hold.ts, moves their files from held/ to public/ and sets the date of the articles."""
import json
import os
import re
import shutil
import sys

day, paths = sys.argv[1], sys.argv[2:]
assert re.fullmatch(r"\d{4}-\d\d-\d\d", day)
p = "src/data/hold.ts"
text = open(p, encoding="utf-8").read()
for path in paths:
    line = f"  '{path}',\n"
    assert text.count(line) == 1, f"not on hold: {path}"
    text = text.replace(line, "")
open(p, "w", encoding="utf-8").write(text)
files = json.load(open("held/files.json"))
for path in paths:
    for name in files.pop(path, []):
        os.makedirs(os.path.dirname("public/" + name), exist_ok=True)
        shutil.move("held/" + name, "public/" + name)
json.dump(files, open("held/files.json", "w"), indent=1)
for path in paths:
    m = re.fullmatch(r"/(de/artikel|articles)/([^/]+)/", path)
    if not m:
        print("check the date by hand:", path)
        continue
    f = "src/data/articles-de.ts" if m.group(1) == "de/artikel" else "src/data/articles.ts"
    s = open(f, encoding="utf-8").read()
    s, n = re.subn(r'("slug": "%s",[\s\S]*?"date": ")\d{4}-\d\d-\d\d(")' % re.escape(m.group(2)), r"\g<1>%s\2" % day, s, count=1)
    assert n == 1, path
    open(f, "w", encoding="utf-8").write(s)
u = "src/data/updated.ts"
s = open(u, encoding="utf-8").read()
for index in ("/articles/", "/de/artikel/", "/tools/"):
    s = re.sub(r"('%s': ')\d{4}-\d\d-\d\d(')" % re.escape(index), r"\g<1>%s\2" % day, s)
open(u, "w", encoding="utf-8").write(s)
print("published:", ", ".join(paths))
