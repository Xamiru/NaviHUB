import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'jalal-al-din-khwarazmshahs-resistance',
  names: [
    { text: 'Jalal al-Din’s resistance to the Mongols', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'war',
  start: {
    alts: [
      {
        value: { d: '1220' },
        cites: [
          {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1231-08' },
        cites: [
          {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '4' }
          },
          {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '6' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 3,
  places: [
    {
      ref: 'place:tbilisi',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '3' }
        }
      ]
    },
    {
      ref: 'place:isfahan',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '4' }
        }
      ]
    },
    {
      ref: 'place:tabriz',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '3' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:khwarazmian-empire',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:mongol-empire',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '6' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:jalal-al-din-mingburnu',
      role: 'leader',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '1' }
        }
      ]
    },
    {
      name: 'Čormaḡun',
      role: 'commander',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '6' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:battle-of-the-indus', rel: 'preceded-by' },
    { ref: 'event:mongol-conquest-of-georgia-and-armenia', rel: 'followed-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Jalāl-al-Din was in fact never able to reign in his ancestral kingdom for more than a brief time.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsah'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q2',
          text: 'Jalāl-al-Din made Ḡiāṯ-al-Din Piršāh his vassal and clashed with the army of the resurgent Abbasid caliph al-Nāṣer (r. 1180-1225).',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsah'
          }
        },
        {
          id: 'q4',
          text: 'Jalāl-al-Din was forced to return to Aḵlāṭ in the hope of carving out for himself a principality in Anatolia.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsah'
          }
        },
        {
          id: 'q5',
          text: 'Jalāl-al-dīn, son of the defeated Ḵᵛārazmšāh Sultan Moḥammad, fled to the west, and assembling under his banner a large number of soldiers, invaded Azarbaijan, Šervān, and Armenia (1225-30), spreading ruin in the occupied areas',
          lang: 'en',
          cite: {
            source: 'iranica-armenia-vi',
            loc: {
              section: 'ARMENIA AND IRAN vi. Armeno-Iranian relations in the Islamic period',
              para: '17'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/armenia-vi'
          }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1227' },
            cites: [
              {
                source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
                loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'In 1227 he reduced the Ismaʿilites of Alamut in northern Persia to tributary status',
        lang: 'en',
        cite: {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '4' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsah'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1231-08' },
            cites: [
              {
                source: 'iranica-jackson-mongols-i-the-people',
                loc: { section: 'MONGOLS i. The people', para: '6' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'Jalāl-al-Din was eliminated in 628/1231, and Čurmāḡun subjugated Georgia and Armenia (1238-9).',
        lang: 'en',
        cite: {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '6' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/mongols' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Jalal_al-Din_Khwarazm-Shah_crossing_the_rapid_Indus_river%2C_escaping_Chinggis_Khan_and_his_army.jpg/1280px-Jalal_al-Din_Khwarazm-Shah_crossing_the_rapid_Indus_river%2C_escaping_Chinggis_Khan_and_his_army.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Jalal_al-Din_Khwarazm-Shah_crossing_the_rapid_Indus_river,_escaping_Chinggis_Khan_and_his_army.jpg',
    credit: { institution: 'British Museum', creator: 'Banwarí Khúrd and Dharm Dás' },
    license: { id: 'public-domain' }
  }
})
