import { definePlace } from '../../schema'

export default definePlace({
  id: 'konya',
  names: [
    { text: 'Konya', lang: 'en', role: 'primary' },
    {
      text: 'Iconium',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '8' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  placeType: 'city',
  regions: ['mena'],
  modernCountry: 'TR',
  coords: {
    lat: 37.877,
    lon: 32.4731,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Konya (ne_id 1159149379)' }
      }
    ]
  }
})
