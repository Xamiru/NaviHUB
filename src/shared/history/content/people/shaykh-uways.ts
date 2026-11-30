import { definePerson } from '../../schema'

export default definePerson({
  id: 'shaykh-uways',
  names: [
    { text: 'Shaykh Uways', lang: 'en', role: 'primary' },
    {
      text: 'Šayḵ Ovays',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '5' } }
      ]
    },
    { text: 'شیخ اویس', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  died: {
    alts: [
      {
        value: { d: '1374-10-09' },
        cites: [
          { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '7' } }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Sultan',
      polity: 'polity:jalayirid-sultanate',
      start: {
        alts: [
          {
            value: { d: '1356' },
            cites: [
              {
                source: 'iranica-jackson-jalayerids',
                loc: { section: 'JALAYERIDS', para: '5' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1374-10-09' },
            cites: [
              {
                source: 'iranica-jackson-jalayerids',
                loc: { section: 'JALAYERIDS', para: '7' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '5' } },
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '7' } }
      ]
    }
  ],
  family: [
    {
      person: 'person:shaykh-hasan-buzurg',
      rel: 'parent',
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '5' } }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Muhammad_b._Muhammad_al-%27Arif_presents_his_work%2C_Farh%C3%A4d_u_Gulistan%2C_to_Shaikh_Uvays_Bahadur_Khan%2C_from_Farh%C3%A4dn%C3%A4ma%2C_Karabagh_and_Ardabil%2C_1369-72._Istanbul_Topkapi_Palace_Museum_Ms._H._678_%28detail%29.jpg/1280px-thumbnail.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Muhammad_b._Muhammad_al-%27Arif_presents_his_work,_Farh%C3%A4d_u_Gulistan,_to_Shaikh_Uvays_Bahadur_Khan,_from_Farh%C3%A4dn%C3%A4ma,_Karabagh_and_Ardabil,_1369-72._Istanbul_Topkapi_Palace_Museum_Ms._H._678_(detail).jpg',
    credit: { institution: 'Selections from Jalayirid Books in the Libraries of Istanbul' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Šayḵ Ovays intervened in the disputes among the Mozaffarid princes, who had deposed their father Mobārez-al-Din Moḥammad.',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '6' } },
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
          text: 'Greater success attended the campaign Ovays headed in person against Amir Vali, who had supplanted the heirs of the Il-khan Ṭaḡā Timur in Gorgān, Astarābād and western Khorasan and from whom he took Ray in 1370-71',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        }
      ]
    },
    {
      kind: 'later-life',
      quotes: [
        {
          id: 'q3',
          text: 'Šayḵ Ovays was a skilled calligrapher and painter who also wrote verse and patronized the poet Salmān-e Sāvaji, the dynasty’s principal panegyrist.',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '16' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q4',
          text: 'The efforts of Šayḵ Ovays to promote economic recovery following the upheavals of the late Il-khanid and Chobanid periods, did not always materialize.',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '17' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        },
        {
          id: 'q5',
          text: 'Yet posterity looked benignly upon Šayḵ Ovays’s reign.',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '17' } },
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
