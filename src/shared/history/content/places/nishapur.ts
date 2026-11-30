import { definePlace } from '../../schema'

export default definePlace({
  id: 'nishapur',
  names: [
    { text: 'Nishapur', lang: 'en', role: 'primary' },
    {
      text: 'Nīšāpūr',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-bosworth-cagri-beg-dawud',
          loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '3' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'city',
  regions: ['iran'],
  modernCountry: 'IR',
  coords: {
    lat: 36.22,
    lon: 58.82,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Neyshabur (ne_id 1159130793)' }
      }
    ]
  }
})
