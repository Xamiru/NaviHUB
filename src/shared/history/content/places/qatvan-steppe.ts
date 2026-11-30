import { definePlace } from '../../schema'

export default definePlace({
  id: 'qatvan-steppe',
  names: [
    {
      text: 'Qaṭvān Steppe',
      lang: 'en',
      role: 'primary',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } }
      ]
    }
  ],
  researched: '2026-11-21',
  placeType: 'battlefield',
  regions: ['russia-central-asia'],
  modernCountry: 'UZ',
  coords: {
    lat: 39.67,
    lon: 66.945,
    cites: [
      {
        source: 'natural-earth-populated-places',
        loc: { section: 'Samarkand (ne_id 1159150569)' }
      }
    ]
  }
})
