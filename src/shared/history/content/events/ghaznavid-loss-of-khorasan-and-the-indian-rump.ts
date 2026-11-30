import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'ghaznavid-loss-of-khorasan-and-the-indian-rump',
  names: [
    { text: 'Ghaznavid loss of Khorasan', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'dissolution',
  start: {
    alts: [
      {
        value: { d: '1040' },
        cites: [
          { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '3' } },
          {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '13' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1186' },
        cites: [
          { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '12' } },
          {
            source: 'loc-afghanistan-country-study-2001',
            loc: { section: 'Ghaznavid and Ghorid Rule', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'south-asia'],
  prominence: 3,
  polities: [
    {
      ref: 'polity:ghaznavid-empire',
      cites: [
        { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '8' } }
      ]
    },
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '8' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:masud-i-of-ghazni',
      role: 'leader',
      cites: [
        { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '6' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:battle-of-dandanqan',
      rel: 'caused-by',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '3' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'As the Saljuqs extended their power, the Ghaznavid territory shrank and finally was confined to their Indian territory, supporting still Persian court poets such as Masʿud-e Saʿd, ʿOṯmān Moḵtāri, and Abu’l-Faraj Runi, until the Turkic Ghurids of Afghanistan put an end to the dynasty in 1186.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '13' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-2/'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q2',
          text: 'Balḵ, Herāt, and Termeḏ eventually passed out of Ghaznavid control and the Nasrid amirate in Sīstān was now within the Saljuq orbit, but Mawdūd’s energy enabled him, after a series of campaigns in southern Afghanistan, to stabilize the situation there and to continue the Ghaznavid traditions of raids (ḡazv) in India.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        },
        {
          id: 'q3',
          text: 'The Ghaznavid empire, though now truncated, still comprised the region of eastern Afghanistan from Kabul to Bost, Baluchistan, and extensive lands in northwestern India, and was strong enough in many ways to deal with the Great Saljuqs on a basis of equality.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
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
            value: { d: '1043' },
            cites: [
              {
                source: 'iranica-bosworth-cagri-beg-dawud',
                loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '5' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q4',
        text: 'In 435/1043-44 Čaḡrī’s son Alp Arslān stopped Masʿūd’s son Šehāb-al-Dawla Mawdūd’s invasion of Balḵ and Ṭoḵārestān, inflicting heavy losses on the Ghaznavid.',
        lang: 'en',
        cite: {
          source: 'iranica-bosworth-cagri-beg-dawud',
          loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '5' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/cagri-beg'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1059' },
            cites: [
              {
                source: 'iranica-bosworth-ghaznavids',
                loc: { section: 'GHAZNAVIDS', para: '8' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'When Ebrāhīm came to the throne in 451/1059, irredentist hopes of recovering the lost territories in western Afghanistan began to look completely unrealistic, hence Ebrāhīm negotiated a peace agreement with the Saljuqs on a basis of what was then the status quo.',
        lang: 'en',
        cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '8' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/ghaznavids'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Mas%27ud_III%27s_minaret_in_Ghazni.jpg/1280px-Mas%27ud_III%27s_minaret_in_Ghazni.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Mas%27ud_III%27s_minaret_in_Ghazni.jpg',
    credit: {
      institution: 'Oxford University Press (Oxford History of India)',
      creator: 'Vincent Arthur Smith'
    },
    license: { id: 'public-domain' }
  }
})
