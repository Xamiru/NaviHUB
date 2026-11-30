import { definePlace } from '../../schema'

export default definePlace({
  id: 'manzikert',
  names: [
    { text: 'Manzikert', lang: 'en', role: 'primary' },
    {
      text: 'Malazgirt',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '8' } }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'battlefield',
  regions: ['mena'],
  modernCountry: 'TR',
  coords: {
    lat: 39.1465,
    lon: 42.5354,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Malazgirt (geonameid 304916)' } }
    ]
  }
})
