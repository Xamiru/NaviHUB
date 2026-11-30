import { definePlace } from '../../schema'

export default definePlace({
  id: 'las-navas-de-tolosa',
  names: [
    {
      text: 'Las Navas de Tolosa',
      lang: 'en',
      role: 'primary',
      cites: [
        {
          source: 'loc-spain-country-study-1988',
          loc: { section: 'CASTILE AND ARAGON', para: '8' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'site',
  regions: ['europe'],
  modernCountry: 'ES',
  coords: {
    lat: 38.3416,
    lon: -3.5395,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Santa Elena (geonameid 2511171)' } }
    ]
  }
})
