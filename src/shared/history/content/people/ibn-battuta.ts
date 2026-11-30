import { definePerson } from '../../schema'

export default definePerson({
  id: 'ibn-battuta',
  names: [
    { text: 'Ibn Battuta', lang: 'en', role: 'primary' },
    {
      text: 'Ebn Baṭṭūṭa',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '1' }
        }
      ]
    },
    { text: 'ابن بطوطه', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1304-02-25' },
        cites: [
          {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1368', approx: true },
        cites: [
          {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['mena', 'subsaharan-africa', 'south-asia'],
  roles: ['writer'],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Ibn_Battuta%2C_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png',
    page: 'https://commons.wikimedia.org/wiki/File:Ibn_Battuta,_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png',
    credit: { institution: 'Sayr mulhimah: min al-Sharq wa-al-Gharb (Egypt, 1961)' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'EBN BAṬṬŪṬA, ŠAMS-AL-DĪN ABŪ ʿABD-ALLĀH MOḤAMMAD (b. Tangier, 17 Rajab 703 /25 February 1304; d. Morocco, 770/1368-9), the most famous Muslim traveler.',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'A Berber from Tangier, he claims to have traveled extensively in Africa, the Middle East, South and Southeast Asia, and China.',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        },
        {
          id: 'q3',
          text: 'His Toḥfat al-noẓẓār fī ḡarāʾeb al-amṣār wa ʿajāʾeb al-asfār, known as the Reḥla (Journey), professes to be a chronological narrative of his journeys from his departure from Tangier as a pilgrim in Rajab 725/June 1324 to his arrival in Fez, Morocco, after a journey to Mali in Ḏu’l-qaʿda 754/December 1353.',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        },
        {
          id: 'q4',
          text: 'We know little about him apart from his book.',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q5',
          text: 'Ebn Ḥajar, citing Ebn Marzūq, says he died as judge of ‘some town or other’',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        }
      ]
    }
  ]
})
