import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'fall-of-alamut',
  names: [
    { text: 'Fall of Alamut', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1256' },
        cites: [
          { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '3' } },
          { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '13' } },
          {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '7' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1256-11-19' },
        cites: [
          { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '3' } }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 1,
  places: [
    {
      ref: 'place:qazvin',
      cites: [
        { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '1' } }
      ]
    },
    {
      ref: 'place:alamut',
      cites: [
        { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '1' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:mongol-empire',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '3' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:hulegu',
      role: 'commander',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '3' } }
      ]
    },
    {
      ref: 'person:rukn-al-din-khurshah',
      role: 'leader',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '3' } }
      ]
    },
    {
      ref: 'person:nasir-al-din-tusi',
      role: 'witness',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '3' } }
      ]
    }
  ],
  related: [
    { ref: 'event:siege-of-baghdad-1258', rel: 'followed-by' },
    { ref: 'event:hasan-sabbah-seizes-alamut', rel: 'preceded-by' },
    { ref: 'event:qiyama-at-alamut', rel: 'preceded-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'ALAMŪT, a high, isolated valley in the Alborz thirty-five kilometers northeast of Qazvīn; the center of an autonomous Ismaʿili state, the valley was defended by numerous fortresses, one of which bears the same name',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        },
        {
          id: 'q2',
          text: 'Hülegü arrived with fresh troops and besieged Gerd Kūh in vain; but he took all the fortresses of Kūhestān and Qūmes before reaching Ray and attacking the bastions of Rūdbār and Alamūt.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '13' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'After the fall of Ḵᵛārazm to the Mongols, the Ismaʿilis were almost the only organized state in Iran, their military power reinforced by numerous fortresses, among them Gerd Kūh near Dāmḡān; a number of learned men gathered in Alamūt’s security, including Naṣīr-al-dīn Ṭūsī.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '13' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        },
        {
          id: 'q4',
          text: 'In 650/1252 the Mongols were installed in Dāmḡān and decided to put an end to both the Ismaʿilis and the caliphate.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '13' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q6',
          text: 'The strongholds of the Nezāri Ismaʿilis (“Assassins”) in the Alborz mountains were captured (654/1256); Baghdad and other cities in Iraq fell, and the Abbasid Caliphate was extinguished (656/1258).',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'The Ismaʿili leader, Rokn-al-Din Ḵur-šāh, was sent to Möngke Qāʾān, but was executed together with his entourage en transit.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        },
        {
          id: 'q8',
          text: 'Shortly thereafter the Ismaʿilis of Iran were systematically massacred by the Mongols with the approval of the Sunnis.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '13' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/alamut'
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
            value: { d: '1256-11-19' },
            cites: [
              {
                source: 'iranica-amitai-hulagu-khan',
                loc: { section: 'HULĀGU KHAN', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'In the first few months of 1256, Hülegü and his generals systematically subdued the majority of the Ismaʿili fortresses in Kuhestān and south of the Caspian Sea, culminating in the capture of Alamut (q.v.) on 29 Šawwāl 654/19 November 1256.',
        lang: 'en',
        cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '3' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/hulagu-khan'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Alamut_Castle%2C_Qazvin_-_1.jpg/1280px-Alamut_Castle%2C_Qazvin_-_1.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Alamut_Castle,_Qazvin_-_1.jpg',
    credit: { creator: 'ImanFakhri' },
    license: { id: 'cc0' }
  }
})
