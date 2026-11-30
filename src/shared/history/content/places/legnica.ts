import { definePlace } from '../../schema'

export default definePlace({
  id: 'legnica',
  names: [
    { text: 'Legnica', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  placeType: 'city',
  regions: ['europe'],
  modernCountry: 'PL',
  coords: {
    lat: 51.2101,
    lon: 16.1619,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Legnica (geonameid 3093692)' } }
    ]
  }
})
