import { definePlace } from '../../schema'

export default definePlace({
  id: 'ghazna',
  names: [
    { text: 'Ghazna', lang: 'en', role: 'primary' },
    {
      text: 'Ghazni',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-afghanistan-country-study-2001',
          loc: { section: 'Ghaznavid and Ghorid Rule', para: '1' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'city',
  regions: ['iran', 'south-asia'],
  modernCountry: 'AF',
  coords: {
    lat: 33.5633,
    lon: 68.4178,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Ghazni (ne_id 1159144617)' }
      }
    ]
  }
})
