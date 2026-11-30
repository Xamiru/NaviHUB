import { definePlace } from '../../schema'

export default definePlace({
  id: 'kaifeng',
  names: [
    { text: 'Kaifeng', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  placeType: 'city',
  regions: ['east-asia'],
  modernCountry: 'CN',
  coords: {
    lat: 34.8519,
    lon: 114.3481,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Kaifeng (ne_id 1159147051)' }
      }
    ]
  }
})
