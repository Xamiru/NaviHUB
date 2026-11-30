import { definePlace } from '../../schema'

export default definePlace({
  id: 'maragheh',
  names: [
    { text: 'Maragheh', lang: 'en', role: 'primary' },
    {
      text: 'Marāḡa',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-lane-tusi-nasir-al-din-biography',
          loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '12' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  placeType: 'city',
  regions: ['iran'],
  modernCountry: 'IR',
  coords: {
    lat: 37.4204,
    lon: 46.22,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Maragheh (ne_id 1159142685)' }
      }
    ]
  }
})
