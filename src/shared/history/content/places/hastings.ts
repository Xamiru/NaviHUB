import { definePlace } from '../../schema'

export default definePlace({
  id: 'hastings',
  names: [
    { text: 'Hastings', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  placeType: 'city',
  regions: ['europe'],
  modernCountry: 'GB',
  coords: {
    lat: 50.8557,
    lon: 0.5801,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Hastings (geonameid 2647356)' } }
    ]
  }
})
