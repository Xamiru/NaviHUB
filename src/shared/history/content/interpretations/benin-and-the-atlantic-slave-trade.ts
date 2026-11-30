import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'benin-and-the-atlantic-slave-trade',
  about: [
    'polity:kingdom-of-benin',
    'event:atlantic-slave-trade',
    'event:portuguese-contact-with-benin'
  ],
  topic: 'other',
  positions: [
    {
      id: 'refused-the-atlantic-trade',
      category: 'scholarly',
      holders: [
        { kind: 'organization', name: 'Library of Congress, Federal Research Division' }
      ],
      statements: [
        {
          id: 'q1',
          text: 'Benin continued to capture slaves and to employ them in its domestic economy, but the Edo state remained unique among Nigerian polities in refusing to participate in the transatlantic trade.',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'The Slave Trade', para: '3' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/7.htm' }
        }
      ]
    },
    {
      id: 'portuguese-bought-war-captives',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Toby Green', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'The Portuguese bought enslaved persons from the Bini, Duarte Pacheco Pereira wrote around 1506, with each war captive selling for 15 manillas of copper.',
          lang: 'en',
          cite: {
            source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
            loc: {
              section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
              para: '56'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
          }
        }
      ]
    },
    {
      id: 'obas-sold-captives-from-1730',
      category: 'scholarly',
      holders: [
        {
          kind: 'organization',
          name: 'Museum of Archaeology and Anthropology, University of Cambridge'
        }
      ],
      statements: [
        {
          id: 'q3',
          text: 'From 1730 onwards, Obas began selling war captives to European traders and the Kingdom began to depend more and more on the slave trade as a source of wealth.',
          lang: 'en',
          cite: {
            source: 'maa-cambridge-kingdom-of-benin',
            loc: { section: 'Kingdom of Benin', para: '20' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://maa.cam.ac.uk/node/1872' }
        }
      ]
    }
  ],
  researched: '2026-10-19'
})
