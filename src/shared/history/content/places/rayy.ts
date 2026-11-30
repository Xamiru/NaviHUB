import { definePlace } from '../../schema'

export default definePlace({
  id: 'rayy',
  names: [
    { text: 'Rayy', lang: 'en', role: 'primary' },
    {
      text: 'Ray',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '5' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'city',
  regions: ['iran'],
  modernCountry: 'IR',
  coords: {
    lat: 35.5935,
    lon: 51.44,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Rey (geonameid 9533872)' } }
    ]
  }
})
