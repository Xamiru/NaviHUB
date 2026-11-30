import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'the-causes-and-nature-of-the-crusades',
  about: ['event:first-crusade'],
  topic: 'causes',
  positions: [
    {
      id: 'developments-in-the-west-and-islamic-disunity',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Peter Jackson' }
      ],
      statements: [
        {
          id: 'q1',
          text: 'There seem to have been small grounds for reports of Muslim persecution of eastern Christians and western pilgrims to Jerusalem and other holy places; the phenomenal response to the pope’s call should be attributed rather to developments in the West itself (see Cahen, 1954).',
          lang: 'en',
          cite: { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/crusades'
          }
        },
        {
          id: 'q2',
          text: 'It is arguable that the death of the Saljuq prince Totoš b. Alp Arslān (488/1095) had removed the one Syrian Muslim ruler capable of halting the Frankish advance, as his two sons Reżwān and Doqāq, ruling respectively in Aleppo and Damascus, lacked their father’s dynamism.',
          lang: 'en',
          cite: { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/crusades'
          }
        }
      ]
    },
    {
      id: 'a-religious-revival-and-an-encounter-of-east-and-west',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Ernest Barker (Encyclopædia Britannica, 1911)' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'The Crusades may be regarded partly as the decumanus fluctus in the surge of religious revival, which had begun in western Europe during the 10th, and had mounted high during the 11th century; partly as a chapter, and a most important chapter, in the history of the interaction of East and West.',
          lang: 'en',
          cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
          }
        },
        {
          id: 'q4',
          text: 'Contemporaries regarded them in the former of these two aspects, as “holy wars” and “pilgrims’ progresses” towards Christ’s Sepulchre; the reflective eye of history must perhaps regard them more exclusively from the latter point of view.',
          lang: 'en',
          cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
          }
        }
      ]
    },
    {
      id: 'the-first-western-colonial-venture',
      category: 'scholarly',
      holders: [
        {
          kind: 'organization',
          name: 'Library of Congress, Federal Research Division (Syria: A Country Study)'
        }
      ],
      statements: [
        {
          id: 'q5',
          text: 'Muslim rule of Christian holy places, overpopulation, and constant warfare in Europe prompted the Crusades, the first major Western colonial venture in the Middle East.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        }
      ]
    }
  ],
  researched: '2026-11-21'
})
