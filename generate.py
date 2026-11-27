#!/usr/bin/env python3
"""generate.py – samlar exakt de meningar Sopsorteraren säger."""
import json, re, os
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, "public", "data.js"), encoding="utf-8").read()

def fält(namn):
    return [m.group(1) for m in re.finditer(r"\b" + namn + r":\s*'([^']*)'", src)]

rader = []
for k in ("tal", "forklaring", "tips"):
    rader += fält(k)

# NIVA_TAL: { 1: '...', 2: '...', 3: '...' }
block = re.search(r"NIVA_TAL:\s*\{(.*?)\}", src, re.S)
if block:
    rader += [m.group(1) for m in re.finditer(r"\d:\s*'([^']*)'", block.group(1))]

# testverktygens svar (nivå 3)
rader += [
    "Magneten fastnar. Det är järn i saken.",
    "Magneten fastnar inte. Då är det inte järn.",
    "Saken flyter i vattnet.",
    "Saken sjunker i vattnet.",
]

for n in (1, 2, 3):
    for s in range(0, 6):
        rader.append(f"Nivå {n} klar. {s} " + ("stjärna!" if s == 1 else "stjärnor!"))
rader.append("Allt skräp sorterat! Nu kan du återvinna.")

seen, ut = set(), []
for r in rader:
    r = r.strip()
    if r and r not in seen:
        seen.add(r); ut.append(r)
json.dump(ut, open(os.path.join(HERE, "stemmer.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(ut), "meningar")
