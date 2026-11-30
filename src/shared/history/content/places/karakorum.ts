import { definePlace } from '../../schema'

export default definePlace({
  id: 'karakorum',
  names: [
    { text: 'Karakorum', lang: 'en', role: 'primary' },
    { text: 'Kharkhorin', lang: 'en', role: 'alternative' }
  ],
  researched: '2026-11-20',
  placeType: 'city',
  regions: ['russia-central-asia', 'east-asia'],
  modernCountry: 'MN',
  coords: {
    lat: 47.1925,
    lon: 102.8135,
    cites: [
      { source: 'geonames-cities500', loc: { section: 'Kharkhorin (geonameid 7648891)' } }
    ]
  }
})
