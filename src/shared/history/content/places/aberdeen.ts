import { definePlace } from '../../schema'

export default definePlace({
  id: 'aberdeen',
  names: [
    { text: 'Aberdeen', lang: 'en', role: 'primary' }
  ],
  researched: '2026-10-19',
  placeType: 'city',
  regions: ['europe'],
  modernCountry: 'GB',
  coords: {
    lat: 57.1704,
    lon: -2.08,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Aberdeen (ne_id 1159135045)' }
      }
    ]
  }
})
