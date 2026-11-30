import { definePerson } from '../../schema'

export default definePerson({
  id: 'marco-polo',
  names: [
    { text: 'Marco Polo', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1254', approx: true },
        cites: [
          {
            source: 'loc-name-authority-marco-polo',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1323', approx: true },
        cites: [
          {
            source: 'loc-name-authority-marco-polo',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia', 'europe'],
  roles: ['other'],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Palazzo_Doria-Tursi_Genova_-_Dipinto_raffigurante_Marco_Polo.jpg/1280px-Palazzo_Doria-Tursi_Genova_-_Dipinto_raffigurante_Marco_Polo.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Palazzo_Doria-Tursi_Genova_-_Dipinto_raffigurante_Marco_Polo.jpg',
    credit: { institution: 'Palazzo Doria-Tursi, Genoa', creator: 'Ettorre' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Much that the Western world of the thirteenth and fourteenth centuries knew about the Mongols and Asia was the result of the famous missions of a Venetian trading family. The first mission was by two brothers, Niccolò and Maffeo Polo, from 1260 to 1268. Another started in 1271, when they were joined by Niccolò\'s son, Marco. Marco Polo, who remained in Asia until 1295, was trusted by Khubilai Khan and undertook a number of diplomatic missions and administrative assignments for him throughout the empire.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/19.htm' }
        }
      ]
    },
    {
      kind: 'works',
      quotes: [
        {
          id: 'q2',
          text: 'The account of his travels, Il milione (or, The Million, known in English as the Travels of Marco Polo), appeared about the year 1299 and astounded the people of Europe, who knew little of the highly developed culture of East Asia.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/19.htm' }
        }
      ]
    }
  ]
})
