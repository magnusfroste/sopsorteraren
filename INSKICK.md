# Trafikresan – inskick

- **Titel:** Trafikresan – säkert till skolan
- **URL:** https://trafikresan.shipholm.dev
- **Kort beskrivning:** Tolv trafiksituationer för åk 1–3: tryck på det du gör för att komma fram säkert – rätt svar ger en stjärna, fel svar en ny chans och en förklaring.
- **Ämne / årskurs / typ / enhet:** Samhälle / FK–2 / Öva / Alla enheter
- **Lgr22:** SH.1-3.1.5 – ”Trafikregler och hur man beter sig i trafiken på ett säkert sätt.”

**long_description**

Trafikresan tränar trafikvett i samhällskunskap åk 1–3 (SH.1-3.1.5). Kotten går till skolan och varje
plats längs vägen är en situation: ett övergångsställe med en bil som kommer, ett trafikljus, en
grusväg utan trottoar, cykeln hemma, parkerade bilar, mörkret, mobilen i handen, bilbältet, bussen som
stannat, övergångsstället med cykeln, bollen som rullar ut och hörlurarna nära vägen.

Frågan skrivs kort och läses upp, och barnet trycker på en av två stora brickor med bild och ett ord.
Rätt val ger en grön ram, en stjärna och en förklaring som både skrivs och läses upp. Fel val kostar
ingen stjärna: brickan skakas, en tipsmening visas, och efter två försök pulserar rätt bricka. Tre
nivåer med fyra situationer vardera, tolv stjärnor och en resa som tar slut – inga liv, ingen klocka,
ingen förlorad omgång.

Allt ritas i canvas, inga bildfiler eller externa resurser. Varje mening finns som färdig mp3-fil
(sv-SE), så appen fungerar även när klassrumsplattan är mutad – då finns texten kvar på skärmen.
Fakta är hämtad från Trafikförordningen 7 kap. 1 §, Transportstyrelsen och NTF; källorna står på
startskärmen tillsammans med Lgr22-punkten.

- **Kortbild:** `public/kort.png` (1200×900, spelmoment)
- **Testbevis:** `node verify.cjs` 0 fel (12 uppgifter, 52 röstfiler), nivå 1 spelad med äkta touch
  (touchStart/touchEnd) till 4 stjärnor, felvägen prövad, 0 px scroll i 1024×768 / 768×1024 /
  390×844 / 1440×900.
