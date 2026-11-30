import { definePolity } from '../../schema'

export default definePolity({
  id: 'eldiguzid-atabegs',
  names: [
    { text: 'Eldiguzid atabegs', lang: 'en', role: 'primary' },
    {
      text: 'Ildegozids',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-luther-atabakan-e-azarbayjan',
          loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '1' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  polityType: 'emirate',
  start: {
    alts: [
      {
        value: { d: '1135', approx: true },
        cites: [
          {
            source: 'iranica-luther-atabakan-e-azarbayjan',
            loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1225' },
        cites: [
          {
            source: 'iranica-luther-atabakan-e-azarbayjan',
            loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '1' }
          },
          {
            source: 'iranica-luther-atabakan-e-azarbayjan',
            loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '10' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 3,
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'ATĀBAKĀN-E ĀḎARBĀYJĀN, an influential family of military slave origin, also called Ildegozids, ruled parts of Arrān and Azarbaijan from about 530/1135-36 to 622/1225; as “Great Atābaks” (atābakān-e aʿẓam) of the Saljuq sultans of Persian Iraq (western Iran), they effectively controlled the sultans from 555/1160 to 587/1181',
          lang: 'en',
          cite: {
            source: 'iranica-luther-atabakan-e-azarbayjan',
            loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/atabakan'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Even before 548/1153, Īldegoz was involved in intrigues resulting from the succession struggle after the death of Masʿūd in 547/1152.',
          lang: 'en',
          cite: {
            source: 'iranica-luther-atabakan-e-azarbayjan',
            loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/atabakan'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'Uzbek is accused by his contemporaries of shameful inaction in the face of the Georgian incursions',
          lang: 'en',
          cite: {
            source: 'iranica-luther-atabakan-e-azarbayjan',
            loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '10' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/atabakan'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q4',
          text: 'All of the Ildegozids were patrons of literature and learning, even though the later ones were apparently more drunken than devout.',
          lang: 'en',
          cite: {
            source: 'iranica-luther-atabakan-e-azarbayjan',
            loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/atabakan'
          }
        },
        {
          id: 'q5',
          text: 'Neẓāmī Ganǰavī certainly dedicated his Ḵosrow o Šīrīn to members of the family, first to Moḥammad, then to Qezel Arslān, along with Sultan Ṭoḡrel, according to Ṣafā',
          lang: 'en',
          cite: {
            source: 'iranica-luther-atabakan-e-azarbayjan',
            loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/atabakan'
          }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Momine_Hatoon_Mausoleum.jpg/1280px-Momine_Hatoon_Mausoleum.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Momine_Hatoon_Mausoleum.jpg',
    credit: { creator: 'Fuad2006' },
    license: { id: 'cc-by', version: '2.5', url: 'https://creativecommons.org/licenses/by/2.5' }
  }
})
