import { definePlace } from '../../schema'

export default definePlace({
  id: 'sabzevar',
  names: [
    { text: 'Sabzevar', lang: 'en', role: 'primary' },
    {
      text: 'Sabzevār',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '1' } }
      ]
    }
  ],
  researched: '2026-11-20',
  placeType: 'city',
  regions: ['iran'],
  modernCountry: 'IR',
  coords: {
    lat: 36.2126,
    lon: 57.6819,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Sabzevar (geonameid 118063)' } }
    ]
  }
})
