import { definePolity } from '../../schema'

export default definePolity({
  id: 'mali-empire',
  names: [
    { text: 'Mali Empire', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  polityType: 'empire',
  start: {
    alts: [
      {
        value: { d: '1200', approx: true, notAfter: '1300' },
        cites: [
          {
            source: 'loc-mauritania-country-study-1987',
            loc: { section: 'SUDANIC EMPIRES AND KINGDOMS', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['subsaharan-africa'],
  prominence: 3,
  cshapes: [
    { set: 'early', code: 184536 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The capture of Koumbi Saleh in 1076 by the Almoravids marked the end of Ghana\'s hegemony, although the kingdom continued to exist for another 125 years. The Mandé, under the leadership of the legendary Sundiata, founded the second great Sudanic kingdom, Mali.',
          lang: 'en',
          cite: {
            source: 'loc-mauritania-country-study-1987',
            loc: { section: 'SUDANIC EMPIRES AND KINGDOMS', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mauritania/7.htm' }
        },
        {
          id: 'q2',
          text: 'By the end of the thirteenth century, the Mali Empire extended over that part of Mauritania previously controlled by Ghana, as well as over the remaining Sahelian regions and the Senegal River Valley.',
          lang: 'en',
          cite: {
            source: 'loc-mauritania-country-study-1987',
            loc: { section: 'SUDANIC EMPIRES AND KINGDOMS', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mauritania/7.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'Sundiata and his successors took over Ghana\'s role in the Saharan trade and in the administration and collection of tribute from vast stretches of the Sudan and the Sahel.',
          lang: 'en',
          cite: {
            source: 'loc-mauritania-country-study-1987',
            loc: { section: 'SUDANIC EMPIRES AND KINGDOMS', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mauritania/7.htm' }
        },
        {
          id: 'q4',
          text: 'The slow decline of the Mali Empire that started at the end of the fourteenth century came about through internal discord and revolts by the inhabitants of vassal states, including the Songhai of Gao.',
          lang: 'en',
          cite: {
            source: 'loc-mauritania-country-study-1987',
            loc: { section: 'SUDANIC EMPIRES AND KINGDOMS', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mauritania/7.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Catalan_Atlas_BNF_Sheet_6_Mansa_Musa_%28cropped%29.jpg/1280px-Catalan_Atlas_BNF_Sheet_6_Mansa_Musa_%28cropped%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Catalan_Atlas_BNF_Sheet_6_Mansa_Musa_(cropped).jpg',
    credit: {
      institution: 'Bibliothèque nationale de France',
      creator: 'Abraham Cresques (attributed)'
    },
    license: { id: 'public-domain' }
  }
})
