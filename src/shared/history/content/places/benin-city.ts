import { definePlace } from '../../schema'

export default definePlace({
  id: 'benin-city',
  names: [
    { text: 'Benin City', lang: 'en', role: 'primary' }
  ],
  researched: '2026-10-19',
  placeType: 'city',
  regions: ['subsaharan-africa'],
  modernCountry: 'NG',
  coords: {
    lat: 6.3424,
    lon: 5.6181,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Benin City (ne_id 1159149127)' }
      }
    ]
  }
})
