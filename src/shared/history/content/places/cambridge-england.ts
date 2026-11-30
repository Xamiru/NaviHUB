import { definePlace } from '../../schema'

export default definePlace({
  id: 'cambridge-england',
  names: [
    { text: 'Cambridge', lang: 'en', role: 'primary' }
  ],
  researched: '2026-10-19',
  placeType: 'city',
  regions: ['europe'],
  modernCountry: 'GB',
  coords: {
    lat: 52.2004,
    lon: 0.1166,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Cambridge (ne_id 1159135079)' }
      }
    ]
  }
})
