import { definePlace } from '../../schema'

export default definePlace({
  id: 'kamakura',
  names: [
    { text: 'Kamakura', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  placeType: 'city',
  regions: ['east-asia'],
  modernCountry: 'JP',
  coords: {
    lat: 35.3109,
    lon: 139.547,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Kamakura (geonameid 1860672)' } }
    ]
  }
})
