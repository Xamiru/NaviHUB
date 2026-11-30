import { definePlace } from '../../schema'

export default definePlace({
  id: 'hakata',
  names: [
    { text: 'Hakata', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  placeType: 'site',
  regions: ['east-asia'],
  modernCountry: 'JP',
  coords: {
    lat: 33.597,
    lon: 130.4081,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Fukuoka (ne_id 1159149927)' }
      }
    ]
  }
})
