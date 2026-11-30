import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'assassination-of-nizam-al-mulk-responsibility',
  about: ['event:assassination-of-nizam-al-mulk', 'person:nizam-al-mulk'],
  topic: 'responsibility',
  framing: {
    id: 'q1',
    text: 'Medieval historians offer different versions for Neẓām-al-Molk’s final demise and Malekšāh’s motives for collaborating with the plot against his vizier.',
    lang: 'en',
    cite: { source: 'iranica-yavari-nezam-al-molk', loc: { section: 'NEẒĀM-AL-MOLK', para: '9' } },
    provenance: {
      via: 'web',
      at: '2026-11-21',
      url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
    }
  },
  positions: [
    {
      id: 'killed-by-the-assassins',
      category: 'scholarly',
      holders: [
        {
          kind: 'scholar',
          name: 'Griffithes Wheeler Thatcher (Encyclopædia Britannica, 1911)',
          discipline: 'historian'
        }
      ],
      statements: [
        {
          id: 'q2',
          text: 'One of their first victims was Hassan’s former friend, Nizam-ul-Mulk, whose son also died under the dagger of a secret murderer.',
          lang: 'en',
          cite: { source: 'britannica-1911-assassin', loc: { section: 'Assassin', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Assassin'
          }
        }
      ]
    },
    {
      id: 'the-sultan-wished-to-be-rid-of-him',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Anuširvān b. Ḵāled', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'The Abbasid vizier Anuširvān b. Ḵāled (d. between 1137 and 1139) believed that Malekšāh had become weary of Neẓām-al-Molk’s long tenure as vizier and wished to get rid of him.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        }
      ]
    },
    {
      id: 'the-sultan-wanted-the-caliphate-for-his-line',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Sobki', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q4',
          text: 'Sobki (V, p. 322) suggested that the monarch was determined to put an end to the Abbasid rule by transferring the caliphate to his own progeny through his grandson Jaʿfar, and that the only obstacle happened to be the person of Neẓām-al-Molk.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        }
      ]
    },
    {
      id: 'ismaili-plot-with-the-sultans-consent',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Bondārī', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q5',
          text: 'According to Bondāri (d. after 1241), the Ismaʿilis had infiltrated Malekšāh’s court and had planned the murder of the vizier, aided and abetted by the sultan’s wife and a tacit nod of approval from the sultan himself',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        }
      ]
    },
    {
      id: 'every-great-murder-was-laid-to-the-nizari-daggers',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Farhad Daftary', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q6',
          text: 'The Nezārīs of the Alamūt period were not the inventors of the policy of assassinating religio-political adversaries in Muslim society, nor were they the last group to resort to such a policy.',
          lang: 'en',
          cite: { source: 'iranica-daftary-fedai', loc: { section: 'FEDĀʾĪ', para: '4' } },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/fedai' }
        },
        {
          id: 'q7',
          text: 'As a result, almost any assassination of any religious, political, or military significance occurring in the central Islamic lands during the Alamūt period was attributed to the daggers of the Nezārī fedāʾīs, who rarely survived their own actual missions.',
          lang: 'en',
          cite: { source: 'iranica-daftary-fedai', loc: { section: 'FEDĀʾĪ', para: '4' } },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/fedai' }
        }
      ]
    }
  ],
  researched: '2026-11-21'
})
