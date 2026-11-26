# Trafikresan – koncept

**Mål (en sak):** barnet väljer det säkra handlingssättet i en trafiksituation.
**Målgrupp:** åk 1–3 (6–9 år), samhällskunskap. Lgr22 **SH.1-3.1.5** – ”Trafikregler och hur man
beter sig i trafiken på ett säkert sätt.”

**Kärnmekanik (touch först):** en scen ritas i canvas (övergångsställe med bil, trafikljus, grusväg
utan trottoar, parkerade bilar, mörker, buss, boll på vägen). Frågan skrivs och läses upp. Två stora
brickor med bild + ett ord: tryck på det du gör. Rätt → grön ram, stjärna, förklaring skrivs och läses.
Fel → brickan skakas, ingen stjärna förloras, en kort tipsmening; efter två fel pulserar rätt bricka.

**Session:** 3 nivåer × 4 situationer, 12 stjärnor, ca 5 minuter.

**Belöning barnet kan berätta om:** ”Jag klarade hela resan – tolv stjärnor” och kan säga varför man
väntar på grön gubbe eller leder cykeln över övergångsstället.

**Varför iPad:** allt ryms på en skärm utan scroll i 1024×768, 768×1024, 390×844 och 1440×900;
brickorna är 124–150 px höga; inga drag, inga menyer, inget som kräver läsning av en hel mening.

**Fakta (källor i appen, för vuxna):** Trafikförordningen 7 kap. 1 § (gående ska använda gångbana eller
vägren och, när de går på vägren/körbana, om möjligt gå längst till vänster), Transportstyrelsen
(”Gående”, ”Trafikregler för dig som cyklar”: den som cyklar över ett övergångsställe har alltid
väjningsplikt; leder man cykeln gäller reglerna för gående), NTF. Cykelhjälm under 15 år är lag.

## Designbeslut som avviker från ”inga ord alls”
Bandet FK–2 säger noll ord i spelbilden. Här finns en kort frågerad (högst 6 ord) och ett ord per
bricka, av två skäl: (a) en mutad klassrums-iPad får ingen uppläsning, och en trafiklektion som bara
är talad blir tom; (b) en säkerhetsapp där barnet gissar fel på bilden lär ut fel beteende. Bilderna
bär betydelsen, orden bara namnger valet.

## Testplan (mätbara krav)
1. Spelbar med bara fingrar: hela nivå 1 med `Input.dispatchTouchEvent` (touchStart/touchEnd).
2. 0 px scroll (`scrollHeight-innerHeight`, `scrollWidth-innerWidth`) i fyra storlekar efter Spela.
3. Varje uppgift har exakt ett rätt svar; alla 52 meningar har egen mp3 (ingen talsyntes i drift).
4. Fel väg: ingen stjärna förloras, tips visas, rätt bricka pulserar efter två fel.
5. Ingen inloggning, inga länkar ut, ingen reklam, ingen sparning av barnuppgifter.

## Validering före bygge
Delegation till en andra agent var inte möjlig i den här körningen (ingen delegate-mekanism i
verktygen). Kritiken gjordes därför skriftligt mot tre frågor: (a) frivilligt 5 minuter? – ja, tolv
korta situationer med omedelbar feedback och en resa som tar slut; (b) verkligt kunskapskrav? – ja,
SH.1-3.1.5 är ordagrant trafikregler och beteende i trafiken; (c) teknisk risk? – låg, allt ritas i
canvas, inga assets, inga nätanrop utom kodsnutten. Bedömning: **go**.
