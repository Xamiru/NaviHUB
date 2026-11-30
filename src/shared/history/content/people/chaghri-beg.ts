import { definePerson } from '../../schema'

export default definePerson({
  id: 'chaghri-beg',
  names: [
    { text: 'Chaghri Beg', lang: 'en', role: 'primary' },
    {
      text: 'Čaḡrī Beg Dāwūd',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-bosworth-cagri-beg-dawud',
          loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '1' }
        }
      ]
    },
    { text: 'چغری بیگ', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '0990', notAfter: '0999' },
        cites: [
          {
            source: 'iranica-bosworth-cagri-beg-dawud',
            loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1060' },
        cites: [
          {
            source: 'iranica-bosworth-cagri-beg-dawud',
            loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '1' }
          }
        ]
      },
      {
        value: { d: '1059' },
        cites: [
          { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '1' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Ibn al-Athir', discipline: 'historian' }
        ]
      }
    ]
  },
  regions: ['iran', 'russia-central-asia'],
  roles: ['military', 'monarch'],
  offices: [
    {
      title: 'Seljuk ruler of Khorasan',
      polity: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'iranica-bosworth-cagri-beg-dawud',
          loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '4' }
        }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Ṭoḡrel led raiding bands westwards, ultimately as far as Iraq, while Čaḡrī remained ruler of Khorasan and carried on war with the Ghaznavids, who still retained much of their might and over the next months did in fact manage to stabilize their frontier along a roughly north-south line through the center of what is modern Afghanistan.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-cagri-beg-dawud',
            loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/cagri-beg'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'The Saljuqs rapidly gained power and Masʿūd’s final attempt to subdue them failed.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-cagri-beg-dawud',
            loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/cagri-beg'
          }
        },
        {
          id: 'q3',
          text: 'Relations between Čaḡrī and his brother Ṭoḡrel always remained good, probably helped by the fact that Ṭoḡrel was childless whereas Čaḡrī had various offspring.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-cagri-beg-dawud',
            loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/cagri-beg'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q4',
          text: 'All the subsequent rulers of this dynasty, as well as those of the Saljuqs of Kermān (descendents of Qāvord b. Čaḡrī) and of Syria (descendents of Totoš b. Alp Arslān), derived from him.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-cagri-beg-dawud',
            loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/cagri-beg'
          }
        },
        {
          id: 'q5',
          text: 'The sources have very little to say about Čaḡrī compared to Ṭoḡrel, about whom there are chronicles, anecdotes, poetry, etc.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-cagri-beg-dawud',
            loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/cagri-beg'
          }
        }
      ]
    }
  ]
})
