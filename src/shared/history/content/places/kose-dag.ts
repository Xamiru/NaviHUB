import { definePlace } from '../../schema'

export default definePlace({
  id: 'kose-dag',
  names: [
    { text: 'Köse Dağ', lang: 'en', role: 'primary' },
    {
      text: 'Kösedağ',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '2' } }
      ]
    }
  ],
  researched: '2026-11-20',
  placeType: 'battlefield',
  regions: ['mena'],
  modernCountry: 'TR'
})
