#!/usr/bin/env node
/* verify.cjs – kontrollerar uppgifterna och rösttäckningen. Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rot = __dirname;
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(rot, 'public/data.js'), 'utf8'), sandbox);
vm.runInContext(fs.readFileSync(path.join(rot, 'public/ljud/lines.js'), 'utf8'), sandbox);

const U = sandbox.window.UPPGIFTER;
const ROST = sandbox.window.__ROST;
let fel = 0;
const kolla = (ok, msg) => { if (!ok) { console.log('FEL:', msg); fel++; } };

kolla(Array.isArray(U) && U.length === 12, `12 uppgifter (${U.length})`);
const perNiva = {};
U.forEach((u, i) => {
  perNiva[u.niva] = (perNiva[u.niva] || 0) + 1;
  const ratt = u.val.filter(v => v.ratt);
  kolla(ratt.length === 1, `uppgift ${i}: exakt ett rätt svar`);
  kolla(u.val.length === 2, `uppgift ${i}: två val`);
  const ord = u.val.map(v => v.ord);
  kolla(new Set(ord).size === ord.length, `uppgift ${i}: unika ord`);
  kolla(new Set(u.val.map(v => v.ikon)).size === u.val.length, `uppgift ${i}: unika ikoner`);
  kolla(u.fraga.split(/\s+/).length <= 8, `uppgift ${i}: frågan är kort (${u.fraga})`);
  kolla(u.forklaring.length > 30, `uppgift ${i}: förklaring finns`);
  [u.tal, u.forklaring, u.tips].forEach(t => {
    kolla(!!ROST[t], `röst saknas: "${t.slice(0, 50)}"`);
  });
  kolla(u.tal.length >= u.fraga.length, `uppgift ${i}: det som sägs bär den skrivna frågan`);
});
[1, 2, 3].forEach(n => kolla(perNiva[n] === 4, `nivå ${n} har 4 uppgifter (${perNiva[n]})`));

// varje mp3 som lines.js pekar på måste finnas och vara större än 400 byte
Object.entries(ROST).forEach(([text, id]) => {
  const p = path.join(rot, 'public/ljud', id + '.mp3');
  kolla(fs.existsSync(p) && fs.statSync(p).size > 400, `ljudfil saknas/tom: ${id} (${text.slice(0, 40)})`);
});
kolla(Object.keys(ROST).length === 52, `52 röstfiler i lines.js (${Object.keys(ROST).length})`);

// fasta rader som appen säger
const app = fs.readFileSync(path.join(rot, 'public/app.js'), 'utf8');
['Nivå ', ' klar. ', ' stjärna', 'Hela resan klar! Du kan trafiken.'].forEach(s =>
  kolla(app.includes(s), `app.js innehåller "${s}"`));

console.log(fel === 0 ? `OK – ${U.length} uppgifter, ${Object.keys(ROST).length} röstfiler, 0 fel` : `${fel} fel`);
process.exit(fel ? 1 : 0);
