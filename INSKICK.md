# Sopsorteraren – inskick

- **Titel:** Sopsorteraren – var ska skräpet?
- **URL:** https://sopsorteraren.shipholm.dev
- **Kort beskrivning:** Femton saker ska i rätt låda: papper, plast, metall, glas, matavfall och farligt avfall. Testa med magnet och vatten – och se vad materialet blir igen.
- **Ämne / årskurs / typ / enhet:** STEM / FK–2 / Öva / Alla enheter
- **Lgr22:** KE.1-3.4.1 – ”Hur material kan sorteras efter några egenskaper, till exempel utseende, om de är magnetiska och om de flyter eller sjunker i vatten. Hur materialen kan återvinnas.”

**long_description**

Sopsorteraren tränar materialkunskap och återvinning i kemi åk 1–3 (KE.1-3.4.1). Kotten har städat i
skogen och fått en hög med skräp. En sak i taget ritas stort på skärmen, frågan skrivs kort och läses
upp, och barnet trycker på den låda saken hör hemma i.

Nivå 1: papper, plast och metall – tidning, mjölkkartong, tvålflaska, plastmugg och metallock.
Nivå 2: glas, matavfall och farligt avfall – syltglas, bananskal, batteri, målarfärg och kaffesump.
Nivå 3: fyra lådor och två undersökningar, en magnet och ett vattenbad. Där ligger fällan som är hela
poängen: aluminiumfolie är metall men fastnar inte på magneten, konservburken av järn gör det, glas
sjunker och plast flyter.

Efter varje rätt svar står det – och sägs – vad materialet blir igen: tidningen blir nytt papper,
plastflaskan blir ny plast, metallen smälts om, glaset blir nytt glas, matresterna blir biogas och
biogödsel. Fel svar kostar ingen stjärna: lådan skakar, en ledtråd visas och efter två försök pulserar
rätt låda. Femton saker, tre nivåer, ungefär fem minuter. All text finns både skriven och inläst, så
appen fungerar med ljudet avstängt.

Fakta är hämtad från Naturvårdsverket och FTI (Förpacknings- och tidningsinsamlingen) om återvinning,
Avfall Sverige om matavfall till biogas och kommunernas regler för farligt avfall.

- **Kortbild:** `public/kort.png` (1200×900, nivå 3: aluminiumfolie, fyra lådor och de två undersökningarna, inget pålagt)
- **Testbevis:** `node verify.cjs` 0 fel (15 uppgifter, 71 röstfiler), alla tre nivåer spelade med äkta
  touch (touchStart/touchEnd) till 5 stjärnor per nivå, felvägen prövad (ledtråd, ingen stjärnförlust,
  rätt låda pulserar efter två fel), magnet och vatten prövade i nivå 3, 2 mp3-uppspelningar i
  webbläsaren, 0 px scroll i 1024×768 / 768×1024 / 390×844 / 1440×900.
