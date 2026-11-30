import { definePlace } from '../../schema'

export default definePlace({
  id: 'multan',
  names: [
    { text: 'Multan', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  placeType: 'city',
  regions: ['south-asia'],
  modernCountry: 'PK',
  coords: {
    lat: 30.2019,
    lon: 71.4531,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Multan (ne_id 1159150647)' }
      }
    ]
  }
})
