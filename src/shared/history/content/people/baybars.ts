import { definePerson } from '../../schema'

export default definePerson({
  id: 'baybars',
  names: [
    { text: 'Baybars', lang: 'en', role: 'primary' },
    {
      text: 'Baybars I',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-egypt-country-study-1990',
          loc: { section: 'Historical Setting', para: '5' }
        }
      ]
    },
    { text: 'الظاهر بيبرس', lang: 'ar', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1223', approx: true },
        cites: [
          {
            source: 'loc-name-authority-baybars-i',
            loc: { section: 'Baybars I, Sultan of Egypt and Syria, 1223?-1277' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1277' },
        cites: [
          {
            source: 'loc-name-authority-baybars-i',
            loc: { section: 'Baybars I, Sultan of Egypt and Syria, 1223?-1277' }
          }
        ]
      }
    ]
  },
  regions: ['mena'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Mamluk sultan',
      polity: 'polity:mamluk-sultanate',
      cites: [
        {
          source: 'loc-egypt-country-study-1990',
          loc: { section: 'Historical Setting', para: '5' }
        },
        { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '3' } }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Frontispiece_to_the_fourth_volume_of_Sultan_Baybars%27_Qur%CA%BCan.jpg/1280px-Frontispiece_to_the_fourth_volume_of_Sultan_Baybars%27_Qur%CA%BCan.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Frontispiece_to_the_fourth_volume_of_Sultan_Baybars%27_Qur%CA%BCan.jpg',
    credit: { institution: 'British Library' },
    license: { id: 'cc0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Qutuz\'s successor, Baybars I, inaugurated the reign of the Mamluks, a dynasty of slave-soldiers of Turkish and Circassian origin that lasted for almost three centuries.',
          lang: 'en',
          cite: {
            source: 'loc-egypt-country-study-1990',
            loc: { section: 'Historical Setting', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/egypt/4.htm' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'The Mamluks themselves waged an active campaign of raiding across the frontier as well as against the Il-khanid ally of Lesser Armenia, reaching a peak with Baybars’ massive incursion in 1277, which included the defeat of the local Mongol force at Albustayn (Elbistān) in April of that year.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    }
  ]
})
