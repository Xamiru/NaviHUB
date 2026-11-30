import { definePolity } from '../../schema'

export default definePolity({
  id: 'qara-khitai',
  names: [
    { text: 'Qara Khitai', lang: 'en', role: 'primary' },
    {
      text: 'Qarā Ḵeṭāy',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '1' } }
      ]
    },
    {
      text: 'Western Liao',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '1' } }
      ]
    },
    {
      text: 'Si Liao',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '1' } }
      ]
    }
  ],
  researched: '2026-11-21',
  polityType: 'empire',
  start: {
    alts: [
      {
        value: { d: '1124' },
        cites: [
          { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '3' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1211' },
        cites: [
          { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '1' } },
          { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '4' } }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'east-asia'],
  prominence: 2,
  cshapes: [
    { set: 'early', code: 862304 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The Qarā Ḵeṭāy empire of Central Asia, existing for less than a century, is an intriguing historical phenomenon, the harbinger of the huge political changes that were to take place in the 13th century as a result of the appearance of the Mongols.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '16' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        },
        {
          id: 'q2',
          text: 'QARĀ ḴEṬĀY, western branch of the Mongolic Qitans, who ruled China as the Liao from 907 to 1124. Upon being toppled from the throne by the Tunguzic Jurchens, they moved to Central Asia and established a new empire under the name Qarā Ḵeṭāy (called Si Liao “Western Liao” by the Chinese).',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'After more than 150 years, the rule of the Qitan Liao dynasty came to an end in northern China in 1124, owing to the attack of new nomadic conquerors, the Jurchens, who sprang forth, as earlier the Qitans themselves did, from the territory of modern Manchuria, and who, as the Jin dynasty, would rule north China for the following century.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        },
        {
          id: 'q4',
          text: 'The establishment of this Sinicized Khitan polity within the environment of Irano-Turkic Muslim Central Asia was a unique phenomenon, which has attracted much interest from modern historians.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q5',
          text: 'The Qarakhanid ruler of Balāsāḡun was struggling at the time with an uprising of the Turkic Qarloq and Qanqlï tribes, and so he invited the Qarā Ḵeṭāy to help put down the rebellion.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        },
        {
          id: 'q6',
          text: 'Soon Kāšḡar and Khotan were also annexed to the new Qarā Ḵeṭāy realm, which extended to the former Uighur and Eastern Qarakhanid territories.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        },
        {
          id: 'q7',
          text: 'As far as state structure is concerned, the Qarā Ḵeṭāy empire continued the tradition of the Qitans of China.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '23' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q8',
          text: 'After some eighty years of existence their empire was crushed by the Naiman (Nāymān) leader Küčlüg (Kučlok) in 608/1211.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q9',
          text: 'Due to the relative religious tolerance of the Qarā Ḵeṭāy, their rule was remembered also by the Muslims as one of the milder epochs in the stormy history of Central Asia.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '27' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/KaraKhitaiAD1200.png/1280px-KaraKhitaiAD1200.png',
    page: 'https://commons.wikimedia.org/wiki/File:KaraKhitaiAD1200.png',
    credit: { creator: 'Gabagool' },
    license: { id: 'cc-by', version: '3.0', url: 'https://creativecommons.org/licenses/by/3.0' }
  }
})
