import { definePlace } from '../../schema'

export default definePlace({
  id: 'somnath',
  names: [
    { text: 'Somnath', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  placeType: 'site',
  regions: ['south-asia'],
  modernCountry: 'IN',
  coords: {
    lat: 20.9077,
    lon: 70.3679,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Verāval (geonameid 1253237)' } }
    ]
  }
})
