#!/usr/bin/env python3
"""generate.py – samlar exakt de meningar appen säger (från data.js + fasta UI-rader)."""
import json, re, os
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, "public", "data.js"), encoding="utf-8").read()

def fält(namn):
    return [m.group(1) for m in re.finditer(r"\b" + namn + r":\s*'([^']*)'", src)]

rader = []
for k in ("tal", "forklaring", "tips"):
    rader += fält(k)
for n in (1, 2, 3):
    for s in range(0, 5):
        rader.append(f"Nivå {n} klar. {s} " + ("stjärna!" if s == 1 else "stjärnor!"))
rader.append("Hela resan klar! Du kan trafiken.")

# frågan skrivs också ut i appen; talsyntesen säger item.fraga bara om tal saknas
seen, ut = set(), []
for r in rader:
    r = r.strip()
    if r and r not in seen:
        seen.add(r); ut.append(r)
json.dump(ut, open(os.path.join(HERE, "stemmer.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(ut), "meningar")
