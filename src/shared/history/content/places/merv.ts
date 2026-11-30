import { definePlace } from '../../schema'

export default definePlace({
  id: 'merv',
  names: [
    { text: 'Merv', lang: 'en', role: 'primary' },
    {
      text: 'Marv',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '1' } }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'city',
  regions: ['iran', 'russia-central-asia'],
  modernCountry: 'TM',
  coords: {
    lat: 37.5938,
    lon: 61.8303,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Mary (geonameid 1218667)' } }
    ]
  }
})
