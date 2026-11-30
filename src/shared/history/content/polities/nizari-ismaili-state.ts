import { definePolity } from '../../schema'

export default definePolity({
  id: 'nizari-ismaili-state',
  names: [
    { text: 'Nizari Ismaili state', lang: 'en', role: 'primary' },
    {
      text: 'state of Alamut',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '11' } }
      ]
    }
  ],
  researched: '2026-11-21',
  polityType: 'confederation',
  start: {
    alts: [
      {
        value: { d: '1090' },
        cites: [
          { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '10' } },
          {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1256' },
        cites: [
          { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '10' } }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:alamut',
      cites: [
        { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '14' } }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Alamut_Castle%2C_Qazvin_-_1.jpg/1280px-Alamut_Castle%2C_Qazvin_-_1.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Alamut_Castle,_Qazvin_-_1.jpg',
    credit: { creator: 'ImanFakhri' },
    license: { id: 'cc0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The state of Alamūt was founded at the time of the progressive weakening of the Fatimid regime in Egypt that began in 468/1060 and put an end to any hope of Ismaʿili domination.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        },
        {
          id: 'q2',
          text: 'Composed of communities scattered from Syria to Khorasan and protected by numerous fortresses, the Ismaʿili commonwealth was not a state in the economic and social sense, but rather a religious community directed by a dāʿī (“summoner,” the representative of the imam) and organized on a military basis; it has been compared with the chivalric orders of monks during the crusades.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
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
          text: 'The Ismaʿilis in Saljuq Iran were victims of increasingly severe repression that provoked a revolt led by the dāʿī of Isfahan, ʿAbd-al-Malek b. ʿAṭṭāš, at the end of the reign of Malekšāh (478/1080).',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'In 485/1092 a Saljuq counterattack was repulsed, and the death of Malekšāh gave the Ismaʿilis a respite to organize and buttress the new state; they supported, then annexed, the small local regimes that resisted Saljuq domination (e.g., Lamasar, taken by Bozorg-ommīd, Ḥasan Ṣabbāḥ’s lieutenant).',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        },
        {
          id: 'q5',
          text: 'In 487/1094, with the death of Mostanṣer, the Fatimid imam in Egypt, the title of imam was disputed by his sons Nezār and Mostaʿlī and finally acquired by the latter.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        },
        {
          id: 'q6',
          text: 'Under Sultan Moḥammad Tapar, the Saljuqs recaptured some of the Ismaʿili fortresses (e.g., Šāh-dez near Isfahan, 500/1107); but for seven years Alamūt successfully resisted the attacks launched by Šīrgīr, the amir of Sāva, owing its final salvation to the death of Moḥammad (511/1118), after which the Saljuq army abandoned the siege.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'By the death of Ḥasan Ṣabbāḥ in 518/1124, the state of Alamūt was firmly established and many fortresses of the Alborz were under its control.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        },
        {
          id: 'q8',
          text: 'Although Ḥasan Ṣabbāḥ had failed to uproot the Saljuqs, he did succeed in founding both a state and the independent Nezāri Ismaʿili daʿwa, which survived the downfall of the Nezāri state.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '13' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q9',
          text: 'The crusaders and Marco Polo were to immortalize the leader of the Assassins as “The Old Man in the Mountain.”',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        },
        {
          id: 'q10',
          text: 'The library and astronomical facilities of Alamūt were famous; its fortresses were a haven for scholars and political figures who had fallen out of favor.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        }
      ]
    }
  ]
})
