import { definePerson } from '../../schema'

export default definePerson({
  id: 'bayju',
  names: [
    { text: 'Baiju', lang: 'en', role: 'primary' },
    {
      text: 'Bāyjū',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '1' } }
      ]
    },
    { text: 'بایجو نویان', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  regions: ['iran', 'mena'],
  roles: ['military'],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'BĀYJŪ (BAIJU or BAIČU), Mongol general and military governor in northwestern Iran (fl. 625/1228-657/1259).',
          lang: 'en',
          cite: { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '1' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/bayju' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'During the interregnum following the death of Ögedei in 639/1241 Bāyjū appears to have been subordinated to the late sovereign’s nephew Batu (Ebn al-ʿAmīd, ed. Cl. Cahen in Bulletin d’études orientales de l’Institut français deDamas 15, 1955-57, p. 130), Güyüg’s rival, who dominated the steppes north of the Caucasus (see golden horde).',
          lang: 'en',
          cite: { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '3' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/bayju' }
        },
        {
          id: 'q3',
          text: 'When Hülegü (Hūlāgū) advanced westward, Bāyjū was among the generals placed under his orders.',
          lang: 'en',
          cite: { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '4' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/bayju' }
        }
      ]
    }
  ]
})
