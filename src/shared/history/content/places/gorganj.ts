import { definePlace } from '../../schema'

export default definePlace({
  id: 'gorganj',
  names: [
    {
      text: 'Gorgānj',
      lang: 'en',
      role: 'primary',
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '3' } }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'city',
  regions: ['russia-central-asia'],
  modernCountry: 'TM',
  coords: {
    lat: 42.3261,
    lon: 59.1531,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Köneürgenç (geonameid 601608)' } }
    ]
  }
})
