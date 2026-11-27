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

const D = sandbox.window.SOPOR;
const ROST = sandbox.window.__ROST;
let fel = 0;
const kolla = (ok, msg) => { if (!ok) { console.log('FEL:', msg); fel++; } };

const bins = Object.keys(D.BINS);
kolla(bins.length === 6, `sex lådor (${bins.length})`);

const perNiva = {};
D.UPPGIFTER.forEach((u, i) => {
  perNiva[u.niva] = (perNiva[u.niva] || 0) + 1;
  const lådor = D.NIVA_BINS[u.niva];
  kolla(!!D.BINS[u.ratt], `uppgift ${i}: rätt låda finns (${u.ratt})`);
  kolla(lådor.includes(u.ratt), `uppgift ${i}: rätt låda finns i nivåns lådor`);
  kolla(lådor.length >= 3 && lådor.length <= 4, `nivå ${u.niva}: 3–4 lådor (${lådor.length})`);
  kolla(typeof u.magnet === 'boolean' && typeof u.flyter === 'boolean', `uppgift ${i}: egenskaper satta`);
  kolla(u.fraga.split(/\s+/).length <= 7, `uppgift ${i}: frågan är kort (${u.fraga})`);
  kolla(u.forklaring.length > 45, `uppgift ${i}: förklaringen förklarar`);
  kolla(/blir|biogas|smälts|användas/.test(u.forklaring), `uppgift ${i}: säger vad materialet blir`);
  [u.tal, u.forklaring, u.tips].forEach(t => kolla(!!ROST[t], `röst saknas: "${t.slice(0, 50)}"`));
  kolla(u.tal === u.fraga || u.tal.length > 0, `uppgift ${i}: tal finns`);
});
[1, 2, 3].forEach(n => kolla(perNiva[n] === 5, `nivå ${n} har 5 uppgifter (${perNiva[n]})`));
kolla(D.UPPGIFTER.length === 15, `15 uppgifter (${D.UPPGIFTER.length})`);

// fakta: magnet-flaggan får bara vara satt på järn/stål
const järn = ['lock', 'burk', 'batteri'];
D.UPPGIFTER.forEach(u => {
  if (u.magnet) kolla(järn.includes(u.sak), `uppgift ${u.sak}: magnet bara på järn`);
});
// aluminiumfolie är metall men inte magnetisk – får inte vara magnet=true
const folie = D.UPPGIFTER.find(u => u.sak === 'folie');
kolla(folie && folie.magnet === false && folie.ratt === 'metall', 'folie: metall utan magnet');
// glas sjunker, plast flyter
D.UPPGIFTER.forEach(u => {
  if (u.sak === 'syltglas' || u.sak === 'flaska') kolla(u.flyter === false, `${u.sak}: glas sjunker`);
  if (u.sak === 'tval' || u.sak === 'mugg' || u.sak === 'pase') kolla(u.flyter === true, `${u.sak}: plast flyter`);
});

// varje mp3 som lines.js pekar på måste finnas
Object.entries(ROST).forEach(([text, id]) => {
  const p = path.join(rot, 'public/ljud', id + '.mp3');
  kolla(fs.existsSync(p) && fs.statSync(p).size > 400, `ljudfil saknas/tom: ${id} (${text.slice(0, 40)})`);
});
kolla(Object.keys(ROST).length >= 50, `minst 50 röstfiler (${Object.keys(ROST).length})`);

// alla nivårader och slutraden har röst
Object.values(D.NIVA_TAL).forEach(t => kolla(!!ROST[t], `nivårad utan röst: ${t.slice(0, 40)}`));
kolla(!!ROST['Allt skräp sorterat! Nu kan du återvinna.'], 'slutraden har röst');
for (let n = 1; n <= 3; n++) for (let s = 0; s <= 5; s++) {
  const t = `Nivå ${n} klar. ${s} ` + (s === 1 ? 'stjärna!' : 'stjärnor!');
  kolla(!!ROST[t], `nivårad utan röst: ${t}`);
}

console.log(fel === 0
  ? `OK – ${D.UPPGIFTER.length} uppgifter, ${Object.keys(ROST).length} röstfiler, 0 fel`
  : `${fel} fel`);
process.exit(fel ? 1 : 0);
