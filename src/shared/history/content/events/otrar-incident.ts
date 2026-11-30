import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'otrar-incident',
  names: [
    { text: 'Otrar incident', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'massacre',
  start: {
    alts: [
      {
        value: { d: '1218' },
        cites: [
          { source: 'iranica-bosworth-otrar', loc: { section: 'OTRĀR', para: '1' } },
          {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '5' }
          },
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Conquest of Khwarizm', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'iran'],
  prominence: 2,
  places: [
    {
      ref: 'place:otrar',
      cites: [
        { source: 'iranica-bosworth-otrar', loc: { section: 'OTRĀR', para: '1' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:khwarazmian-empire',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      ref: 'polity:mongol-empire',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:genghis-khan',
      role: 'leader',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      ref: 'person:muhammad-ii-of-khwarazm',
      role: 'leader',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      name: 'Inaljuq Ghayir Khan',
      role: 'perpetrator',
      cites: [
        { source: 'iranica-bosworth-otrar', loc: { section: 'OTRĀR', para: '1' } }
      ]
    }
  ],
  figures: [
    {
      key: 'deaths',
      value: {
        alts: [
          {
            value: { min: 450, max: 450 },
            cites: [
              { source: 'iranica-bosworth-otrar', loc: { section: 'OTRĀR', para: '1' } }
            ],
            heldBy: [
              { kind: 'scholar', name: 'Clifford Edmund Bosworth', discipline: 'historian' }
            ]
          }
        ]
      }
    }
  ],
  related: [
    {
      ref: 'event:mongol-invasion-of-the-khwarazmian-empire',
      rel: 'led-to',
      cites: [
        { source: 'iranica-bosworth-otrar', loc: { section: 'OTRĀR', para: '1' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In 615/1218 occurred the massacre at Otrār of 450 Muslim merchants sent by Čengiz Khan (q.v.) from his ordu to open up commercial relations with the Khwarazmian dominions, one of its leaders being in fact called Ḵᵛāja ʿOmar Otrāri. The governor of the town Inālčïq (Ināljuq/Ināljeq) Ḡāyer/Qāyer Khan, who was a kinsman of the Ḵᵛārazmšāh, apparently with the agreement of the king himself, arrested the merchants, confiscated the goods in their caravan, and slaughtered them',
          lang: 'en',
          cite: { source: 'iranica-bosworth-otrar', loc: { section: 'OTRĀR', para: '1' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/otrar' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'In the opening years of the 13th century, Otrār was ruled, according to Nasavi, by a Qarakhanid prince, Tāj-al-Din Bilge (Belgā) Khan, a vassal of the Qara Khitay, whom the Ḵᵛārazmšāh ʿAlāʾ-al-Din Moḥammad killed at Nasā shortly before the Mongols appeared',
          lang: 'en',
          cite: { source: 'iranica-bosworth-otrar', loc: { section: 'OTRĀR', para: '1' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/otrar' }
        },
        {
          id: 'q4',
          text: 'In 1218 the governor of an eastern province of Khwarizm mistreated several Mongol emissaries.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Conquest of Khwarizm', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/12.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'The town nevertheless revived somewhat and was in existence two centuries later, for Timur died there in 807/1405 after meeting Toqtamïš',
          lang: 'en',
          cite: { source: 'iranica-bosworth-otrar', loc: { section: 'OTRĀR', para: '1' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/otrar' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1218' },
            cites: [
              {
                source: 'iranica-morgan-chinggis-khan',
                loc: { section: 'ČENGĪZ KHAN', para: '5' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'Whether Čengīz had determined to attack the lands of Islam at this stage is not clear, but the Ḵᵛārazmšāh himself resolved any doubt by executing a Mongol ambassador who had come to protest at the murder and plunder of a caravan of merchants from Mongolia on the order of Inaljuq Ghayir (Īnāljoq Ḡāyer) Khan, the governor of the Khwarezmian frontier city of Otrār (615/1218).',
        lang: 'en',
        cite: { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/chinggis-khan'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1219' },
            cites: [
              { source: 'iranica-bosworth-otrar', loc: { section: 'OTRĀR', para: '1' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'ʿAlāʾ-al-Din Moḥammad’s subsequent rejection of an embassy from Čengiz seeing reparations made a Mongol invasion of his territories inevitable, and in 616/1219 the Khan appeared on the Jaxartes with an army, besieged Otrār, and, after a lengthy investiture, captured it. He razed its walls and its citadel, deported much of its population, and executed Ḡāyer Khan',
        lang: 'en',
        cite: { source: 'iranica-bosworth-otrar', loc: { section: 'OTRĀR', para: '1' } },
        provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/otrar' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/%D0%93%D0%BE%D1%80%D0%BE%D0%B4%D0%B8%D1%89%D0%B5_%D0%9E%D1%82%D1%8B%D1%80%D0%B0%D1%80_%D1%81_%D0%B2%D0%BE%D0%B7%D0%B4%D1%83%D1%85%D0%B0.jpg/1280px-%D0%93%D0%BE%D1%80%D0%BE%D0%B4%D0%B8%D1%89%D0%B5_%D0%9E%D1%82%D1%8B%D1%80%D0%B0%D1%80_%D1%81_%D0%B2%D0%BE%D0%B7%D0%B4%D1%83%D1%85%D0%B0.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:%D0%93%D0%BE%D1%80%D0%BE%D0%B4%D0%B8%D1%89%D0%B5_%D0%9E%D1%82%D1%8B%D1%80%D0%B0%D1%80_%D1%81_%D0%B2%D0%BE%D0%B7%D0%B4%D1%83%D1%85%D0%B0.jpg',
    credit: { creator: 'Coopypasted' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
