# Sopsorteraren – koncept

**Mål (en sak):** barnet avgör vilket material en sak är gjord av och lägger den i rätt kärl.
**Målgrupp:** åk 1–3 (6–9 år), kemi/naturorienterande ämnen. Lgr22 **KE.1-3.4.1** – ”Hur material kan
sorteras efter några egenskaper, till exempel utseende, om de är magnetiska och om de flyter eller
sjunker i vatten. Hur materialen kan återvinnas.”

**Kärnmekanik (touch först):** en sak ritas stort i mitten (tidning, mjölkkartong, tvålflaska,
syltglas, bananskal, batteri, målarfärg, wellpapp, plastpåse, aluminiumfolie, glasflaska,
konservburk). Frågan skrivs kort och läses upp. Tre till fyra lådor längst ned, med eget märke och
namn: tryck på den låda saken hör hemma i. Rätt → grön ram, stjärna och en förklaring som säger vad
materialet blir igen (”Tidningen blir nytt papper”). Fel → lådan skakar, ingen stjärna förloras, en
kort ledtråd; efter två fel pulserar rätt låda.

**Nivåer:** 1) papper, plast, metall – fem tydliga saker. 2) glas, mat, farligt avfall – fem nya
sorters skräp. 3) fyra lådor och två undersökningar: en magnet och ett vattenbad. Där ligger
fällan som är hela poängen: aluminiumfolie är metall men fastnar inte på magneten, och glas och
metall sjunker medan plast flyter.

**Session:** 3 nivåer × 5 saker = 15 stjärnor, ca 5 minuter.

**Belöning barnet kan berätta om:** ”Jag klarade alla femton – och folie är metall fast magneten
inte fastnar.”

**Varför iPad:** allt ryms utan scroll i 1024×768, 768×1024, 390×844 och 1440×900; lådorna är
117–162 px höga; inga drag, inga menyer, ingen text som måste läsas för att spela.

**Fakta (källor i appen, för vuxna):** Naturvårdsverket och FTI om återvinning av papper, plast,
metall och glas; Avfall Sverige om matavfall som blir biogas och biogödsel; kommunernas
miljöstationer om farligt avfall (batterier, målarfärg). Egenskaperna i datat är kontrollerade:
magnet bara på järn/stål, aluminium är metall utan magnet, glas sjunker, hushållsplast flyter.
`node verify.cjs` kontrollerar både faktaflaggor och rösttäckning.

## Designbeslut som avviker från ”inga ord alls”
Frågeraden (högst 7 ord) och lådornas namn står skrivna, av två skäl: (a) en mutad klassrums-iPad
får ingen uppläsning, och en sorteringsapp som bara är talad blir tom; (b) lådnamnen är själva
ämnesordförrådet (metall, glas, farligt avfall) och ska gå att peka på för den vuxne. Lådorna har
dessutom eget märke och färg, och vid nivåstart lyser de i tur och ordning medan nivåraden säger
namnen – två hints som säger samma sak.

## Testplan (mätbara krav)
1. Spelbar med bara fingrar: alla tre nivåer med `Input.dispatchTouchEvent` (touchStart/touchEnd).
2. 0 px scroll (`scrollHeight-innerHeight`, `scrollWidth-innerWidth`) i fyra storlekar efter Spela.
3. Varje uppgift har exakt en rätt låda, rätt låda finns bland nivåns lådor, 3–4 lådor per nivå.
4. Alla 71 meningar appen säger har egen mp3 (sv-SE-Sofie), och mp3-anropen syns i
   `performance.getEntriesByType('resource')` – inte bara som 200 på `lines.js`.
5. Fel väg: ingen stjärna förloras, ledtråd visas, rätt låda pulserar efter två fel.
6. Ingen inloggning, inga länkar ut, ingen reklam, ingen sparning av barnuppgifter.

## Validering före bygge
Delegation till en andra agent var inte möjlig i den här körningen (ingen delegate-mekanism i
verktygen). Kritiken gjordes skriftligt mot tre frågor: (a) frivilligt fem minuter? – ja, femton
saker med omedelbart svar och stjärnor, samma ”en till bara”-loop som Kotten-serien; (b) träffar det
ett verkligt kunskapskrav? – ja, KE.1-3.4.1 ordagrant, inklusive både egenskaperna (magnet, flyter)
och återvinningen; (c) teknisk risk? – låg: statisk sajt, canvas-ritning utan assets, samma skelett
som Trafikresan. Riskerna var i stället faktafel (aluminium/magnet) och att lådraden blir för stor
på telefon – båda är nu kontrollerade av `verify.cjs` respektive mätningen i fyra storlekar.
