import { definePlace } from '../../schema'

export default definePlace({
  id: 'nicaea',
  names: [
    { text: 'Nicaea', lang: 'en', role: 'primary' },
    {
      text: 'İznik',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'city',
  regions: ['mena'],
  modernCountry: 'TR',
  coords: {
    lat: 40.4286,
    lon: 29.7211,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'İznik (geonameid 745026)' } }
    ]
  }
})
