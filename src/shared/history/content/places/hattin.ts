import { definePlace } from '../../schema'

export default definePlace({
  id: 'hattin',
  names: [
    {
      text: 'Hattin',
      lang: 'en',
      role: 'primary',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'site',
  regions: ['mena'],
  modernCountry: 'IL',
  coords: {
    lat: 32.8001,
    lon: 35.503,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Kfar H̱ittim (geonameid 294532)' } }
    ]
  }
})
