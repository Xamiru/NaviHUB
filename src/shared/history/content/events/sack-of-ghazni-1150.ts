import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'sack-of-ghazni-1150',
  names: [
    { text: 'Sack of Ghazni by ʿAlāʾ-al-Dīn Ḥosayn Jahānsūz', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'other',
  start: {
    alts: [
      {
        value: { d: '1150' },
        cites: [
          {
            source: 'iranica-hambly-delhi-sultanate-i',
            loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
          }
        ]
      }
    ]
  },
  regions: ['south-asia', 'iran'],
  prominence: 3,
  places: [
    {
      ref: 'place:ghazni',
      cites: [
        {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ghurid-dynasty',
      cites: [
        {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:ghaznavid-empire',
      cites: [
        {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '1' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'ghurids',
      name: 'The Ghurids',
      polity: 'polity:ghurid-dynasty',
      cites: [
        {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
        }
      ]
    },
    {
      key: 'ghaznavids',
      name: 'The Ghaznavids',
      polity: 'polity:ghaznavid-empire',
      cites: [
        {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:ala-al-din-husayn',
      role: 'leader',
      side: 'ghurids',
      cites: [
        {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
        }
      ]
    },
    {
      name: 'Bahrāmšāh',
      role: 'head-of-state',
      side: 'ghaznavids',
      cites: [
        {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '1' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:ghurid-conquest-of-northern-india',
      rel: 'led-to',
      cites: [
        {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
        }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Ḡazna and Bost suffered frightful sackings by ʿAlāʾ-al-Dīn Ḥosayn, in which colleges and libraries were despoiled, and the buildings of previous sultans destroyed',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '5' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        },
        {
          id: 'q2',
          text: 'The rulers of the Kingdom of Ghor, southeast of Herat, captured and burned Ghazni, just as the Ghaznavids had once conquered Ghor.',
          lang: 'en',
          cite: {
            source: 'loc-afghanistan-country-study-2001',
            loc: { section: 'Ghaznavid and Ghorid Rule', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/afghanistan/8.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'After the Saljuq sultan Sanǰar had placed the Ghaznavid sultan Bahrāmšāh on the throne in Ḡazna in 512/1118 as his protégé, the suzerainty exercised by the Ghaznavids over Ḡūr since the time of Maḥmūd and Masʿūd in the early 5th/11th century inevitably weakened. ʿAlāʾ-al-dīn Ḥosayn’s predecessors were still tribal chiefs, given to internecine squabbling; and this allowed Bahrāmšāh early in his reign to follow a policy of divide and rule in Ḡūr. Bahrāmšāh allegedly had ʿAlāʾ-al-dīn’s brother, Qoṭb-al-dīn Moḥammad, poisoned; when another brother, Sayf-al-dīn Sūrī, led a military expedition against Ḡazna, the sultan captured him and had him crucified. A further brother, Bahāʾ-al-dīn Sām, died before he could avenge his two brothers.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ala-al-din-hosayn'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'ʿAlāʾ-al-dīn now assumed command of Bahāʾ-al-dīn Sām’s army and marched into Zamīn Dāvar (the region of modern Qandahār). A battle took place there near the town of Tegīnābād, in which the Ghurid infantry, behind the protection of a wall of padded shields, managed to overcome the Ghaznavids’ war-elephants and cavalry. Bahrāmšāh fled towards Ḡazna and, after further reverses, retired to the Ghaznavid provinces in northern India. Ḡazna was now given over to a frightful sacking by ʿAlāʾ-al-dīn, which earned him the sobriquet of “the World-Incendiary” (Jahānsūz).',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ala-al-din-hosayn'
          }
        },
        {
          id: 'q5',
          text: 'All the tombs of the Ghaznavid sultans were broken into and the corpses exhumed and burnt, with the exception of those of Maḥmūd, Masʿūd, and Ebrāhīm; the rich public buildings and libraries of the Ghaznavids, erected from the booty of India, were despoiled; and exemplary vengeance was taken on all those in any way implicated in the previous killings of the Ghurid leaders.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ala-al-din-hosayn'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'The last two Ghaznavids, Ḵosrow Shah (547-55/1152-60) and Ḵosrow Malek (555-82/1160-86), controlled only the Punjab, and under their rule the cities there must have experienced further persianization.',
          lang: 'en',
          cite: {
            source: 'iranica-hambly-delhi-sultanate-i',
            loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/delhi-sultanate/delhi-sultanate-i-political-and-cultural-history/'
          }
        },
        {
          id: 'q7',
          text: 'After this disaster, Ḡazna never recovered its former glory and became a petty provincial town.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ala-al-din-hosayn'
          }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1150' },
            cites: [
              {
                source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
                loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
              },
              {
                source: 'iranica-hambly-delhi-sultanate-i',
                loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'ʿAlāʾ-al-dīn then marched southwards to Bost and destroyed the palaces and buildings of the Ghaznavids there (545/1150-51).',
        lang: 'en',
        cite: {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/ala-al-din-hosayn'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/US_agencies_seek_to_preserve_Ghazni_Minarets_DVIDS432801_%28cropped_and_retouched%29.jpg/1280px-US_agencies_seek_to_preserve_Ghazni_Minarets_DVIDS432801_%28cropped_and_retouched%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:US_agencies_seek_to_preserve_Ghazni_Minarets_DVIDS432801_(cropped_and_retouched).jpg',
    credit: { creator: '1st Lt. Laura Childs' },
    license: { id: 'cc0' }
  }
})
