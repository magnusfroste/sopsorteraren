/* Trafikresan – uppgifterna. Fakta: Trafikförordningen 7 kap. 1 §,
   Transportstyrelsen (Gående, Trafikregler för dig som cyklar), NTF. */
window.UPPGIFTER = [
  /* ---------- Nivå 1 ---------- */
  {
    niva: 1, scen: 'overgang',
    fraga: 'En bil kommer. Vad gör du?',
    tal: 'En bil kommer. Vad gör du?',
    val: [
      { ikon: 'spring', ord: 'Spring', ratt: false },
      { ikon: 'stanna', ord: 'Stanna', ratt: true }
    ],
    forklaring: 'Stanna och titta först. Bilen ska stanna för dig på övergångsstället, men föraren måste hinna se dig.',
    tips: 'Titta först. Bilen måste se dig innan du går.'
  },
  {
    niva: 1, scen: 'ljus',
    fraga: 'Vilken gubbe får du gå på?',
    tal: 'Vilken gubbe får du gå på?',
    val: [
      { ikon: 'ga', ord: 'Grön', ratt: true },
      { ikon: 'vanta', ord: 'Röd', ratt: false }
    ],
    forklaring: 'Grön gubbe betyder gå. Röd gubbe betyder vänta – även om vägen ser tom ut.',
    tips: 'Röd gubbe betyder vänta.'
  },
  {
    niva: 1, scen: 'grus',
    fraga: 'Ingen trottoar. Vilken sida?',
    tal: 'Här finns ingen trottoar. Vilken sida av vägen går du på?',
    val: [
      { ikon: 'vanster', ord: 'Vänster', ratt: true },
      { ikon: 'hoger', ord: 'Höger', ratt: false }
    ],
    forklaring: 'Gå längst till vänster, då möter du bilarna och ser dem komma.',
    tips: 'Gå på vänster sida, så ser du bilarna som kommer emot dig.'
  },
  {
    niva: 1, scen: 'cykel',
    fraga: 'Vad tar du på dig?',
    tal: 'Du ska cykla. Vad tar du på dig?',
    val: [
      { ikon: 'hjalme', ord: 'Hjälm', ratt: true },
      { ikon: 'huvud', ord: 'Inget', ratt: false }
    ],
    forklaring: 'Cykelhjälm. Den som är under 15 år måste ha hjälm när den cyklar.',
    tips: 'Hjälmen skyddar huvudet om du faller.'
  },

  /* ---------- Nivå 2 ---------- */
  {
    niva: 2, scen: 'parkerad',
    fraga: 'Var går du över vägen?',
    tal: 'Bilar står parkerade längs vägen. Var går du över?',
    val: [
      { ikon: 'parkerad', ord: 'Mellan bilarna', ratt: false },
      { ikon: 'overgang', ord: 'Vid övergångsstället', ratt: true }
    ],
    forklaring: 'Vid övergångsstället. Mellan parkerade bilar syns du inte för den som kör.',
    tips: 'Mellan bilar syns du inte. Gå där föraren ser dig.'
  },
  {
    niva: 2, scen: 'morker',
    fraga: 'Det är mörkt. Vad har du på dig?',
    tal: 'Det är mörkt ute. Vad har du på dig?',
    val: [
      { ikon: 'reflex', ord: 'Reflex', ratt: true },
      { ikon: 'mork', ord: 'Inget', ratt: false }
    ],
    forklaring: 'Reflex. En reflex syns på långt håll i mörkret – utan reflex syns du nästan inte alls.',
    tips: 'I mörkret syns du bara med reflex.'
  },
  {
    niva: 2, scen: 'mobil',
    fraga: 'Vad tittar du på?',
    tal: 'Du går över gatan. Vad tittar du på?',
    val: [
      { ikon: 'mobil', ord: 'Mobilen', ratt: false },
      { ikon: 'vag', ord: 'Vägen', ratt: true }
    ],
    forklaring: 'Vägen. Med blicken i mobilen hinner du inte se bilen som svänger.',
    tips: 'Lägg undan mobilen när du går över.'
  },
  {
    niva: 2, scen: 'bil',
    fraga: 'Du åker bil. Vad gör du?',
    tal: 'Du åker bil. Vad gör du först?',
    val: [
      { ikon: 'balte', ord: 'Bälte', ratt: true },
      { ikon: 'losa', ord: 'Inget bälte', ratt: false }
    ],
    forklaring: 'Bälte på. Bilbälte är lag på för alla som åker bil.',
    tips: 'Sätt på bältet innan bilen kör.'
  },

  /* ---------- Nivå 3 ---------- */
  {
    niva: 3, scen: 'buss',
    fraga: 'Bussen har stannat. Var går du?',
    tal: 'Bussen har stannat vid hållplatsen. Var går du över vägen?',
    val: [
      { ikon: 'bussfram', ord: 'Framför bussen', ratt: false },
      { ikon: 'bussvanta', ord: 'Vänta på bussen', ratt: true }
    ],
    forklaring: 'Vänta tills bussen har kört. Framför bussen ser du inte bilarna som kommer på andra sidan.',
    tips: 'Bussen skymmer sikten. Vänta tills den kört.'
  },
  {
    niva: 3, scen: 'overgang-cykel',
    fraga: 'Du cyklar. Vad gör du vid övergångsstället?',
    tal: 'Du cyklar fram till ett övergångsställe. Vad gör du?',
    val: [
      { ikon: 'cykla', ord: 'Cykla över', ratt: false },
      { ikon: 'leda', ord: 'Led cykeln', ratt: true }
    ],
    forklaring: 'Led cykeln. Den som cyklar över ett övergångsställe har alltid väjningsplikt – leder du cykeln räknas du som gående.',
    tips: 'Kliv av och led cykeln, då räknas du som gående.'
  },
  {
    niva: 3, scen: 'boll',
    fraga: 'Bollen rullar ut på vägen. Vad gör du?',
    tal: 'Bollen rullar ut på vägen. Vad gör du?',
    val: [
      { ikon: 'boll', ord: 'Springer efter', ratt: false },
      { ikon: 'vuxen', ord: 'Hämtar en vuxen', ratt: true }
    ],
    forklaring: 'Hämta en vuxen. Bollen är inte värd ett spring ut i trafiken – be en vuxen hämta den.',
    tips: 'Spring aldrig ut efter bollen. Hämta en vuxen.'
  },
  {
    niva: 3, scen: 'musik',
    fraga: 'Du går nära vägen. Vad har du i öronen?',
    tal: 'Du går nära en trafikerad väg. Vad har du i öronen?',
    val: [
      { ikon: 'horlurar', ord: 'Hörlurar', ratt: false },
      { ikon: 'utanhorlurar', ord: 'Inget ljud', ratt: true }
    ],
    forklaring: 'Inget ljud i öronen. Hör du inte bilen kan du inte akta dig för den.',
    tips: 'Utan hörlurar hör du bilen komma.'
  }
];
