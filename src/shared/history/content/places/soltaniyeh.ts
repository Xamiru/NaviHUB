import { definePlace } from '../../schema'

export default definePlace({
  id: 'soltaniyeh',
  names: [
    { text: 'Soltaniyeh', lang: 'en', role: 'primary' },
    {
      text: 'Solṭāniya',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  placeType: 'city',
  regions: ['iran'],
  modernCountry: 'IR',
  coords: {
    lat: 36.4332,
    lon: 48.7947,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Solţānīyeh (geonameid 117799)' } }
    ]
  }
})
