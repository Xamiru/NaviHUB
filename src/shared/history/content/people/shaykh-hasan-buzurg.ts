import { definePerson } from '../../schema'

export default definePerson({
  id: 'shaykh-hasan-buzurg',
  names: [
    { text: 'Shaykh Hasan Buzurg', lang: 'en', role: 'primary' },
    {
      text: 'Ḥasan-e Bozorg',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } }
      ]
    },
    { text: 'شیخ حسن بزرگ', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  died: {
    alts: [
      {
        value: { d: '1356-07' },
        cites: [
          { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['military', 'politician'],
  offices: [
    {
      title: 'Olus-beg',
      polity: 'polity:jalayirid-sultanate',
      start: {
        alts: [
          {
            value: { d: '1336' },
            cites: [
              {
                source: 'iranica-jackson-jalayerids',
                loc: { section: 'JALAYERIDS', para: '4' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1356-07' },
            cites: [
              {
                source: 'iranica-jackson-jalayerids',
                loc: { section: 'JALAYERIDS', para: '4' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Gold_dinar_of_Hasan_Buzurg.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Gold_dinar_of_Hasan_Buzurg.jpg',
    credit: { institution: 'Numista' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Known as Ḥasan-e Uljatāi, or more often as Ḥasan-e Bozorg to distinguish him from his Cho-banid rival Ḥasan-e Kučak, he first entered the struggle after Arpa’s downfall in 1336 when, at the instigation of the Oirad (Uyrāt) amir Ḥājji Taḡai (Ṭaḡāy), governor of Diār Bakr, he enthroned Moḥammad in opposition to the puppet Il-khan Musā set up by ʿAli Pādšāh.',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Having been promoted to the dignitary of amir-e olus (or olus-beg ‘chief amir’) under Abu Saʿid, he was accused in 1331 of conspiring against the Il-khan with his former wife, a granddaughter of Čoban (Čobān, q.v.) named Baḡdād ḵātun, whom Abu Saʿid had misappropriated.',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        },
        {
          id: 'q3',
          text: 'Dismissed from office, he was imprisoned in the fortress of Kemāḵ, but was released the following year and sent to Anatolia as governor',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        },
        {
          id: 'q4',
          text: 'In order to strengthen his position against Ḥasan-e Kučak, he may have acknowledged the sovereignty of the Mamluk Sultan al-Nāṣer Moḥammad just prior to that ruler’s death in 1341, striking coins and making the ḵoṭba in his name at Baghdad',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q5',
          text: 'Whatever the case, at no time during his own autonomous rule in Baghdad did Ḥasan-e Bozorg claim sovereign status; rather, he contented himself with the title olus-beg right until his death in Rajab 757/July 1356.',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        }
      ]
    }
  ]
})
