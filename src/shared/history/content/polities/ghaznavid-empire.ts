import { definePolity } from '../../schema'

export default definePolity({
  id: 'ghaznavid-empire',
  names: [
    { text: 'Ghaznavid Empire', lang: 'en', role: 'primary' },
    {
      text: 'Ghaznavids',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '1' } }
      ]
    }
  ],
  researched: '2026-11-21',
  polityType: 'empire',
  start: {
    alts: [
      {
        value: { d: '0977' },
        cites: [
          { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '1' } }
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
  regions: ['iran', 'south-asia', 'russia-central-asia'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:ghazna',
      cites: [
        { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '1' } }
      ]
    },
    {
      ref: 'place:lahore',
      cites: [
        { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '12' } }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 12844800 }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Ghaznavid_Empire_%28map%29.jpg/1280px-Ghaznavid_Empire_%28map%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Ghaznavid_Empire_(map).jpg',
    credit: { creator: 'Arab League; Khwarezmia' },
    license: { id: 'cc-by', version: '4.0', url: 'https://creativecommons.org/licenses/by/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The first of the Turkic states in the region was the Ghaznavid Empire, established in the last years of the tenth century.',
          lang: 'en',
          cite: {
            source: 'loc-uzbekistan-country-study-1996',
            loc: { section: 'Mawarannahr', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/uzbekistan/3.htm' }
        },
        {
          id: 'q2',
          text: 'Out of the Samanid Dynasty came the first great Islamic empire in Afghanistan, the Ghaznavid, whose warriors, raiding deep into the Indian subcontinent, assured the domination of Sunni Islam in what is now Afghanistan, Pakistan, and parts of India.',
          lang: 'en',
          cite: {
            source: 'loc-afghanistan-country-study-2001',
            loc: { section: 'Ghaznavid and Ghorid Rule', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/afghanistan/8.htm' }
        },
        {
          id: 'q3',
          text: 'The most renowned of the dynasty\'s rulers was Mahmud, who consolidated control over the areas south of the Amu Darya then carried out devastating raids into India--looting Hindu temples and seeking converts to Islam.',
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
          id: 'q4',
          text: 'Some of the more talented Turkish slaves rose through the ranks to become army commanders and generals.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-2/'
          }
        },
        {
          id: 'q5',
          text: 'When the Samanid state began to weaken, some of these military leaders entertained the idea of independence and rebelled against their sovereign.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-2/'
          }
        },
        {
          id: 'q6',
          text: 'In 962 a Turkish slave governor of the Samanids, Alptigin, conquered Ghazna (in present-day Afghanistan) and established a dynasty, the Ghaznavids, that lasted to 1186.',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Islamic Conquest', para: '10' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/iran/9.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q7',
          text: 'On Sebüktigin’s death, Maḥmūd successfully asserted his right to succeed in Ḡazna over a brother, Esmāʿīl (399/998), and thereafter was in sole control of all the former Samanid lands south of the Oxus, comprising Khorasan and what is now Afghanistan.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        },
        {
          id: 'q8',
          text: 'Thus by his death, Maḥmūd had constituted the most powerful and extensive empire known in the Islamic world since the heyday of the ʿAbbasid caliphate.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '5' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q9',
          text: 'The line of the Ghaznavids continued for some thirty more years, briefly under Bahrāmšāh’s son Ḵosrowšāh, and then, with a greater duration, under the latter’s son Ḵosrow Malek (the two similar names are often confused and the events of their reigns conflated in the sources).',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '12' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        },
        {
          id: 'q10',
          text: 'Thus now, for the first time since Maḥmūd had thrown off Samanid authority in 389/999, the Ghaznavid realm was subject to an outside power.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        },
        {
          id: 'q11',
          text: 'The Ghurids thereby succeeded to the heritage of the Ghaznavids in Afghanistan and northwestern India, but did not enjoy it for long; within a generation, their empire succumbed in turn to their ancient rivals, the Ḵᵛārazmšāhs.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '12' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q12',
          text: 'The sources do make it clear, however, that the sultans’ exercise of political power and the administrative apparatus which gave it shape came very speedily to be within the Perso-Islamic tradition of statecraft and monarchical rule, with the ruler as a distant figure, buttressed by divine favor, ruling over a mass of traders, artisans, peasants, etc., whose prime duty was obedience in all respects but above all in the payment of taxes.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '14' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        },
        {
          id: 'q13',
          text: 'In terms of cultural championship and the support of Persian poets, they were far more Persian than the ethnically Iranian Buyids, whose support of Arabic letters in preference to Persian is well known.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '14' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-2/'
          }
        }
      ]
    }
  ]
})
