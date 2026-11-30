import { definePlace } from '../../schema'

export default definePlace({
  id: 'calabar',
  names: [
    { text: 'Calabar', lang: 'en', role: 'primary' }
  ],
  researched: '2026-10-19',
  placeType: 'city',
  regions: ['subsaharan-africa'],
  modernCountry: 'NG',
  coords: {
    lat: 4.9604,
    lon: 8.33,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Calabar (ne_id 1159138777)' }
      }
    ]
  }
})
