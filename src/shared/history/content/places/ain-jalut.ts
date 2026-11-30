import { definePlace } from '../../schema'

export default definePlace({
  id: 'ain-jalut',
  names: [
    { text: 'Ain Jalut', lang: 'en', role: 'primary' },
    {
      text: 'ʿAyn Jālut',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } }
      ]
    }
  ],
  researched: '2026-11-20',
  placeType: 'battlefield',
  regions: ['mena'],
  modernCountry: 'IL'
})
