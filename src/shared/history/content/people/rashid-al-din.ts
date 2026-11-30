import { definePerson } from '../../schema'

export default definePerson({
  id: 'rashid-al-din',
  names: [
    { text: 'Rashid al-Din', lang: 'en', role: 'primary' },
    {
      text: 'Rašid-al-Din Fażl-Allāh Ṭabib Hamadāni',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '1' }
        }
      ]
    },
    { text: 'رشیدالدین فضل‌الله همدانی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1247', approx: true },
        cites: [
          {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '2' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1318-07' },
        cites: [
          {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '4' }
          },
          {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['politician', 'writer', 'scholar'],
  offices: [
    {
      title: 'Vizier',
      polity: 'polity:ilkhanate',
      start: {
        alts: [
          {
            value: { d: '1298', approx: true },
            cites: [
              {
                source: 'iranica-melville-jame-al-tawarik',
                loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '2' }
              },
              {
                source: 'iranica-amitai-il-khanids-i-dynastic-history',
                loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '14' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1318' },
            cites: [
              {
                source: 'iranica-amitai-il-khanids-i-dynastic-history',
                loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '14' }
              },
              {
                source: 'iranica-melville-jame-al-tawarik',
                loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '2' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '2' }
        },
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '14' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Rashid_al-Din_Tabib_-_Jami_al-Tawarikh%2C_f.45v_detail_-_c._1306-15.png/1280px-Rashid_al-Din_Tabib_-_Jami_al-Tawarikh%2C_f.45v_detail_-_c._1306-15.png',
    page: 'https://commons.wikimedia.org/wiki/File:Rashid_al-Din_Tabib_-_Jami_al-Tawarikh,_f.45v_detail_-_c._1306-15.png',
    credit: { institution: 'University of Edinburgh' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Rašid-al-Din (ca. 1247-1318) entered Mongol service as a physician, but he came to prominence and power in 1298 with his appointment as co-vizier with Saʿd-al-Din Sāvaji.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Rašid-al-Din first has importance as an administrator, lasting in this job until 1318.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '14' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q3',
          text: 'No less important, he was entrusted by Ḡāzān with writing the history of the Mongols and their steppe predecessors.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '14' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q4',
          text: 'He was a prolific author and wrote on many practical and theoretical subjects aside from the Jāmeʿ al-tawāriḵ',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q5',
          text: 'Early in his reign, the venerable vizier and historian Rašid-al-Din was tried and executed, leaving his enemy ʿAli Šāh as the sole vizier.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '18' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q6',
          text: 'He remained joint vizier until his dismissal at the start of Abu Saʿid’s reign, only to be coaxed out of retirement by Amir Čobān (q.v.) and ultimately to his death from the intrigues of his rivals',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q7',
          text: 'While there is little reason to doubt Rašid-al-Din’s overall authorship of the Jāmeʿ al-tawāriḵ, the work has generally been considered a collective effort, partly carried out by research assistants',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        }
      ]
    }
  ]
})
