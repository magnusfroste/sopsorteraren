/* Sopsorteraren – uppgifterna.
   Fakta: Naturvårdsverket och FTI (Förpacknings- och tidningsinsamlingen) om
   återvinning av papper, plast, metall och glas; Livsmedelsverket och Avfall Sverige
   om matavfall till biogas; kommunernas miljöstationer om farligt avfall.
   Egenskaperna (magnet, flyter/sjunker) är kontrollerade mot materialen. */
window.SOPOR = {
  BINS: {
    papper:  { namn: 'Papper',  farg: '#C08A2E' },
    plast:   { namn: 'Plast',   farg: '#2F7FA8' },
    metall:  { namn: 'Metall',  farg: '#7C8B96' },
    glas:    { namn: 'Glas',    farg: '#3E8E5A' },
    mat:     { namn: 'Mat',     farg: '#6E8B3D' },
    farligt: { namn: 'Farligt', farg: '#C4453C' }
  },
  NIVA_BINS: {
    1: ['papper', 'plast', 'metall'],
    2: ['glas', 'mat', 'farligt'],
    3: ['papper', 'plast', 'metall', 'glas']
  },
  NIVA_TAL: {
    1: 'Nivå 1. Tre lådor: papper, plast och metall.',
    2: 'Nivå 2. Nu kommer glas, mat och farligt avfall.',
    3: 'Nivå 3. Papper, plast, metall och glas. Testa med magneten om du är osäker.'
  },
  UPPGIFTER: [
    /* ---------- Nivå 1 ---------- */
    {
      niva: 1, sak: 'tidning', ratt: 'papper',
      fraga: 'Var lägger du tidningen?',
      tal: 'Var lägger du tidningen?',
      magnet: false, flyter: true,
      forklaring: 'Tidningen blir nytt papper. Pappersfibrerna kan användas igen, men blir kortare för varje gång.',
      tips: 'Tidningen är gjord av papper.'
    },
    {
      niva: 1, sak: 'mjolk', ratt: 'papper',
      fraga: 'Var hör mjölkkartongen hemma?',
      tal: 'Var hör mjölkkartongen hemma?',
      magnet: false, flyter: true,
      forklaring: 'Kartongen blir ny kartong. Skölj ur den först, så blir återvinningen bättre.',
      tips: 'En kartong är gjord av papper.'
    },
    {
      niva: 1, sak: 'tval', ratt: 'plast',
      fraga: 'Var lägger du tvålflaskan?',
      tal: 'Var lägger du tvålflaskan?',
      magnet: false, flyter: true,
      forklaring: 'Plastflaskan blir ny plast. Skölj ur den och låt korken sitta på.',
      tips: 'Flaskan är gjord av plast.'
    },
    {
      niva: 1, sak: 'mugg', ratt: 'plast',
      fraga: 'Var lägger du plastmuggen?',
      tal: 'Var lägger du plastmuggen?',
      magnet: false, flyter: true,
      forklaring: 'Plastmuggen blir ny plast. Plast kan smältas om till nya saker.',
      tips: 'Muggen är gjord av plast.'
    },
    {
      niva: 1, sak: 'lock', ratt: 'metall',
      fraga: 'Var lägger du metallocket?',
      tal: 'Var lägger du metallocket?',
      magnet: true, flyter: false,
      forklaring: 'Locket är metall och blir ny metall. Metall kan smältas om hur många gånger som helst.',
      tips: 'Locket är av metall. Testa med magneten.'
    },

    /* ---------- Nivå 2 ---------- */
    {
      niva: 2, sak: 'syltglas', ratt: 'glas',
      fraga: 'Var lägger du syltglaset?',
      tal: 'Var lägger du syltglaset?',
      magnet: false, flyter: false,
      forklaring: 'Glaset blir nytt glas. Glas sorteras efter färg och smälts om.',
      tips: 'Glaset är av glas, inte plast.'
    },
    {
      niva: 2, sak: 'banan', ratt: 'mat',
      fraga: 'Var lägger du bananskalet?',
      tal: 'Var lägger du bananskalet?',
      magnet: false, flyter: true,
      forklaring: 'Bananskalet blir biogas och biogödsel. Matrester blir fordonsgas.',
      tips: 'Bananskal är matrester.'
    },
    {
      niva: 2, sak: 'batteri', ratt: 'farligt',
      fraga: 'Var lämnar du det gamla batteriet?',
      tal: 'Var lämnar du det gamla batteriet?',
      magnet: true, flyter: false,
      forklaring: 'Batteriet är farligt avfall. Det innehåller metaller som kan användas igen, men också ämnen som skadar naturen.',
      tips: 'Batterier är farligt avfall. Lämna dem i batteriholken.'
    },
    {
      niva: 2, sak: 'farg', ratt: 'farligt',
      fraga: 'Var lämnar du målarfärgen?',
      tal: 'Var lämnar du målarfärgen?',
      magnet: false, flyter: false,
      forklaring: 'Målarfärg är farligt avfall. Lämna den på miljöstationen – där blir den omhändertagen, och inget hamnar i vattnet.',
      tips: 'Färg är farligt avfall.'
    },
    {
      niva: 2, sak: 'sump', ratt: 'mat',
      fraga: 'Var lägger du kaffesumpen?',
      tal: 'Var lägger du kaffesumpen?',
      magnet: false, flyter: false,
      forklaring: 'Kaffesumpen blir biogas och biogödsel, precis som annat matavfall.',
      tips: 'Kaffesump är matrester.'
    },

    /* ---------- Nivå 3 ---------- */
    {
      niva: 3, sak: 'kartong', ratt: 'papper',
      fraga: 'Var lägger du kartongen?',
      tal: 'Var lägger du kartongen?',
      magnet: false, flyter: true,
      forklaring: 'Kartongen blir ny kartong. Vik ihop den så tar den mindre plats.',
      tips: 'Wellpapp är gjord av papper.'
    },
    {
      niva: 3, sak: 'pase', ratt: 'plast',
      fraga: 'Var lägger du plastpåsen?',
      tal: 'Var lägger du plastpåsen?',
      magnet: false, flyter: true,
      forklaring: 'Plastpåsen blir ny plast. En påse kan bli en ny påse.',
      tips: 'Påsen är gjord av plast.'
    },
    {
      niva: 3, sak: 'folie', ratt: 'metall',
      fraga: 'Var lägger du folien?',
      tal: 'Var lägger du folien?',
      magnet: false, flyter: false,
      forklaring: 'Folien är metall, fast den inte fastnar på magneten. Aluminium smälts om till ny metall.',
      tips: 'Folie är metall, även om magneten inte fastnar.'
    },
    {
      niva: 3, sak: 'flaska', ratt: 'glas',
      fraga: 'Var lägger du glasflaskan?',
      tal: 'Var lägger du glasflaskan?',
      magnet: false, flyter: false,
      forklaring: 'Flaskan blir nytt glas. Glas kan smältas om och bli nya flaskor.',
      tips: 'Flaskan är av glas.'
    },
    {
      niva: 3, sak: 'burk', ratt: 'metall',
      fraga: 'Var lägger du konservburken?',
      tal: 'Var lägger du konservburken?',
      magnet: true, flyter: false,
      forklaring: 'Burken är av järn och fastnar på magneten. Den blir ny metall.',
      tips: 'Burken är av metall. Testa med magneten.'
    }
  ]
};
