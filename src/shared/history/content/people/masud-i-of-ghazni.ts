import { definePerson } from '../../schema'

export default definePerson({
  id: 'masud-i-of-ghazni',
  names: [
    { text: 'Masud I of Ghazni', lang: 'en', role: 'primary' },
    {
      text: 'Masʿūd b. Maḥmūd',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-bosworth-cagri-beg-dawud',
          loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '3' }
        }
      ]
    },
    { text: 'مسعود غزنوی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  died: {
    alts: [
      {
        value: { d: '1041' },
        cites: [
          { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '6' } }
        ]
      }
    ]
  },
  regions: ['iran', 'south-asia'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Sultan of the Ghaznavid Empire',
      polity: 'polity:ghaznavid-empire',
      start: {
        alts: [
          {
            value: { d: '1030' },
            cites: [
              {
                source: 'iranica-bosworth-dandanqan',
                loc: { section: 'DANDĀNQĀN', para: '2' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1041' },
            cites: [
              {
                source: 'iranica-bosworth-dandanqan',
                loc: { section: 'DANDĀNQĀN', para: '2' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '2' } },
        { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '6' } }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Mas%27udIGhaznavidCoin.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Mas%27udIGhaznavidCoin.jpg',
    credit: { institution: 'Classical Numismatic Group' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Maḥmud was succeeded first by his son Moḥammad, his designated heir, who was, however, overcome by his more martial brother Masʿud.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '13' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-2/'
          }
        },
        {
          id: 'q2',
          text: 'Though personally brave, Masʿūd’s judgement was inferior to that of his father, and his arbitrary behavior aroused antagonisms within the army and the civilian bureaucracy which impaired the efficiency of the military machine and the administration which had to find the taxation to pay for it.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        },
        {
          id: 'q3',
          text: 'He continued his father’s policy of campaigning in both India and Persia, personally leading the army on occasion, as in the attack on the Qalʿat-al-ʿAḏrāʾ (Virgin fortress) of Hānsī to the northwest of Delhi, in 428/1037',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q4',
          text: 'Masʿūd, despaired of retrieving the situation and fully expecting to lose Ḡazna itself, retired to India, but he was deposed and killed by a rebellion of his troops when crossing the Indus in 432/1041',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        }
      ]
    }
  ]
})
