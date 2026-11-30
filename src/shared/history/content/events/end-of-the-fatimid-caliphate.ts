import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'end-of-the-fatimid-caliphate',
  names: [
    { text: 'End of the Fatimid Caliphate', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'dissolution',
  start: {
    alts: [
      {
        value: { d: '1171' },
        cites: [
          {
            source: 'iranica-daftary-fatimids-relations-with-persia',
            loc: { section: 'FATIMIDS, relations with Persia', para: '1' }
          },
          { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '34' } }
        ]
      }
    ]
  },
  regions: ['mena'],
  prominence: 2,
  places: [
    {
      ref: 'place:cairo',
      cites: [
        {
          source: 'iranica-daftary-fatimids-relations-with-persia',
          loc: { section: 'FATIMIDS, relations with Persia', para: '1' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:fatimid-caliphate',
      cites: [
        {
          source: 'iranica-daftary-fatimids-relations-with-persia',
          loc: { section: 'FATIMIDS, relations with Persia', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:ayyubid-sultanate',
      cites: [
        {
          source: 'loc-syria-country-study-1987',
          loc: { section: 'Succeeding Caliphates and Kingdoms', para: '6' }
        }
      ]
    },
    {
      ref: 'polity:abbasid-caliphate',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '34' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:saladin',
      role: 'leader',
      cites: [
        {
          source: 'iranica-daftary-fatimids-relations-with-persia',
          loc: { section: 'FATIMIDS, relations with Persia', para: '1' }
        }
      ]
    },
    {
      name: 'Shīrgūh',
      role: 'commander',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '34' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:battle-of-hattin-and-the-fall-of-jerusalem',
      rel: 'led-to',
      cites: [
        {
          source: 'loc-syria-country-study-1987',
          loc: { section: 'Succeeding Caliphates and Kingdoms', para: '5' }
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
          text: 'Established in 297/909 in Efrīqīya, the seat of the Fatimids was later transferred to Egypt in 362/973, and the dynasty was finally overthrown by Ṣalāḥ-al-Dīn (Saladin) in 567/1171, when the fourteenth and last Fatimid caliph, al-ʿĀżed (555-67/1160-71), lay dying in Cairo.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-fatimids-relations-with-persia',
            loc: { section: 'FATIMIDS, relations with Persia', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/fatimids'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q2',
          text: 'When the last Shia Fatimid caliph died, Nur ad Din secured Egypt as well.',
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
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1163' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '34' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q3',
        text: 'Since the days of Godfrey and Baldwin I., Egypt had been a goal of Latin ambition, and the capture of Ascalon must obviously have given form and strength to the projects for its conquest. Plans of attack were sketched: routes were traced: distances were measured; and finally in 1163 there came the impulse from within which turned these plans into action.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '34' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1164' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '34' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q4',
        text: 'The Shiite caliphs of Egypt were by this time the playthings of contending viziers, as the Sunnite caliphs of Bagdad had long been the puppets of Turkish sultans or amirs; and in 1164 Amalric I. and Nureddin were fighting in Egypt in support of two rival viziers, Dirgham and Shawar.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '34' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1169-01' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '34' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'Nureddin’s Kurdish lieutenant, Shīrgūh, succeeded in establishing in power the vizier whom he favoured, and finally in becoming vizier himself (January 1169); and when he died, his nephew Saladin (Sala-ed-din) succeeded to his position (March 1169), and made himself, on the death of the caliph in 1171, sole ruler in Egypt.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '34' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Bab_al_Nasr%2C_Fatimid_Cairo.jpg/1280px-Bab_al_Nasr%2C_Fatimid_Cairo.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Bab_al_Nasr,_Fatimid_Cairo.jpg',
    credit: { creator: 'Md iet' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0' }
  }
})
