import { definePlace } from '../../schema'

export default definePlace({
  id: 'dandanqan',
  names: [
    { text: 'Dandanqan', lang: 'en', role: 'primary' },
    {
      text: 'Dandānqān',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '1' } }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'battlefield',
  regions: ['iran', 'russia-central-asia'],
  modernCountry: 'TM'
})
