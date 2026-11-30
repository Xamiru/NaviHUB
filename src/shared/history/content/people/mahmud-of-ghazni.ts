import { definePerson } from '../../schema'

export default definePerson({
  id: 'mahmud-of-ghazni',
  names: [
    { text: 'Mahmud of Ghazni', lang: 'en', role: 'primary' },
    {
      text: 'Maḥmud b. Sebüktegin',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-bosworth-mahmud-b-sebuktegin',
          loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '1' }
        }
      ]
    },
    {
      text: 'Yamin al-Dawla',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '3' } }
      ]
    },
    { text: 'محمود غزنوی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  family: [
    {
      person: 'person:masud-i-of-ghazni',
      rel: 'child',
      cites: [
        { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '6' } }
      ]
    }
  ],
  born: {
    alts: [
      {
        value: { d: '0971' },
        cites: [
          {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1030-04-30' },
        cites: [
          {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '9' }
          }
        ]
      }
    ]
  },
  diedIn: {
    ref: 'place:ghazna',
    cites: [
      {
        source: 'iranica-bosworth-mahmud-b-sebuktegin',
        loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '9' }
      }
    ]
  },
  regions: ['iran', 'south-asia'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Ruler of the Ghaznavid Empire',
      polity: 'polity:ghaznavid-empire',
      start: {
        alts: [
          {
            value: { d: '0998' },
            cites: [
              {
                source: 'iranica-bosworth-mahmud-b-sebuktegin',
                loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '1' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1030' },
            cites: [
              {
                source: 'iranica-bosworth-mahmud-b-sebuktegin',
                loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '1' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-bosworth-mahmud-b-sebuktegin',
          loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '1' }
        },
        {
          source: 'iranica-bosworth-mahmud-b-sebuktegin',
          loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '4' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Mahmud_in_robe_from_the_caliph.jpg/1280px-Mahmud_in_robe_from_the_caliph.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Mahmud_in_robe_from_the_caliph.jpg',
    credit: { institution: 'Saudi Aramco World', creator: 'Rashid al-Din Hamadani' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Maḥmud, originally a young Samanid general, took advantage of the confusion in the Samanid state and the dissensions within it under its last amirs, and defeated the army of Esmāʿil II, the last of the Samanids, in 1005, and became the master of Khorasan, while his allies, the Turkic Qaraḵanids, occupied the northern domains of the Samanids.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-2/'
          }
        },
        {
          id: 'q2',
          text: 'By the time of his death, Mahmud ruled the entire Hindu Kush region as far east as the Punjab as well as territories far north of the Amu Darya.',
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
      kind: 'early-life',
      quotes: [
        {
          id: 'q3',
          text: 'Sebüktegin had risen in the slave guard of the Samanid amirs, through the patronage of his master Alptigin, to become by his death in 387/997 the virtually independent ruler in Ghazna of a principality extending over eastern and southern Afghanistan and the Kabul River valley, while still acknowledging the theoretical suzerainty of his ancient masters, the Samanids of Bukhara, who were by then in palpable decline.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
          }
        },
        {
          id: 'q4',
          text: 'Maḥmud was thus well placed, from his military backing and experience in warfare, to assert his right to succeed his father over all his territories, and not just in Khorasan, when the latter died in 387/997.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q5',
          text: 'Now firmly in power, Maḥmud turned against the Samanid slave commander Begtuzun, who had taken over Khorasan while Maḥmud was engaged in the succession war with his brother Esmāʿil.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
          }
        },
        {
          id: 'q6',
          text: 'In return, the caliph sent him an investiture charter (manšur) for all his territories and awarded him the honorifics of Yamin-al-Dawla wa Amin-al-Mella (the first of these becoming the one by which Mahmud was best known, to the extent that later historians such as Juzjāni refer to the Ghaznavid dynasty as the Yaminiya) and that of Wali or Mawlā Amir-al-Moʾmenin',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
          }
        },
        {
          id: 'q7',
          text: 'A Ghaznavid army invaded Ḵᵛārazm in 408/1017, ended the Maʾmunid line, and began a reign of terror in the land, after which it was entrusted to one of Maḥmud’s slave commanders, Altuntaš, with the ancient title of Ḵᵛārazmšāh.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
          }
        },
        {
          id: 'q8',
          text: 'Maḥmud came to Ray, overran the city without any difficulty, had a large part of the library there burned, and unleashed a reign of terror against alleged heretics and infidels (bāṭeni, qarmaṭi), who were stoned by his order.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q9',
          text: 'Mahmud died at Ghazni in 1030, the year following his expedition to Persia.',
          lang: 'en',
          cite: {
            source: 'britannica-1911-mahmud-of-ghazni',
            loc: { section: 'Mahmud of Ghazni', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Mahmud_of_Ghazni'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q10',
          text: 'Maḥmud’s military machine was thus undoubtedly a formidable one, but the empire which he built up could not have functioned without an infrastructure of highly capable Persian secretaries and officials recruited from such provinces of long-established Muslim scholarship and culture as Khorasan and attracted from even outside the Ghaznavid lands—for instance, from the Buyid amirates of western Persia.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
          }
        },
        {
          id: 'q11',
          text: 'As noted above, in both official and popular history the image of Maḥmud as a Sunni hero, the hammer of heretics and implanter of Islam in the Indian subcontinent, was to resonate through the Islamic world for centuries to come.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '13' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
          }
        }
      ]
    }
  ]
})
