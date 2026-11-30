import { definePlace } from '../../schema'

export default definePlace({
  id: 'runnymede',
  names: [
    {
      text: 'Runnymede',
      lang: 'en',
      role: 'primary',
      cites: [
        {
          source: 'tna-education-magna-carta-1214-1225',
          loc: { section: 'Source 6: Magna Carta, 1215' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'site',
  regions: ['europe'],
  modernCountry: 'GB',
  coords: {
    lat: 51.4316,
    lon: -0.5524,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Egham (geonameid 2650188)' } }
    ]
  }
})
