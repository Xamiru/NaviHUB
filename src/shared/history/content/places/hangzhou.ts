import { definePlace } from '../../schema'

export default definePlace({
  id: 'hangzhou',
  names: [
    { text: 'Hangzhou', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  placeType: 'city',
  regions: ['east-asia'],
  modernCountry: 'CN',
  coords: {
    lat: 30.2519,
    lon: 120.1681,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Hangzhou (ne_id 1159151387)' }
      }
    ]
  }
})
