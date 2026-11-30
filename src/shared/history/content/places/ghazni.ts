import { definePlace } from '../../schema'

export default definePlace({
  id: 'ghazni',
  names: [
    { text: 'Ghazni', lang: 'en', role: 'primary' },
    {
      text: 'Ḡazna',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'city',
  regions: ['south-asia'],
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
