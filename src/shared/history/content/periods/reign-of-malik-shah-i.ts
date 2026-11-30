import { definePeriod } from '../../schema'

export default definePeriod({
  id: 'reign-of-malik-shah-i',
  names: [
    { text: 'Reign of Malik-Shah I', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  periodType: 'reign',
  start: {
    alts: [
      {
        value: { d: '1073' },
        cites: [
          {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
          }
        ]
      },
      {
        value: { d: '1072' },
        cites: [
          {
            source: 'iranica-hamadani-khayyam-omar-i-life',
            loc: { section: 'KHAYYAM, OMAR i. LIFE', para: '5' }
          },
          {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Islamic Conquest', para: '11' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress (country studies)' }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1092' },
        cites: [
          {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
          },
          {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '7' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 2,
  parent: 'polity:great-seljuk-empire',
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Great_Seljuk_Empire_in_1092%2C_before_death_of_Malik_Shah_I.png/1280px-Great_Seljuk_Empire_in_1092%2C_before_death_of_Malik_Shah_I.png',
    page: 'https://commons.wikimedia.org/wiki/File:Great_Seljuk_Empire_in_1092,_before_death_of_Malik_Shah_I.png',
    credit: { creator: 'YusufEren38' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Under Malekšāh the Saljuqid power was honored, through a number of successful campaigns, as far north as Kāšḡar and Khotan in eastern Central Asia, and as far west as Syria, Anatolia, and even the Yemen, with the caliph in Baghdad subservient to the wishes of the great Saljuqid sultans.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-3'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q2',
          text: 'Neẓām-al-Molk and the sultan visited the shrines of Musā b. Jaʿfar al-Kāẓem (d. 799), the seventh Shiʿi Imam, that of Aḥmad b. Ḥanbal (d. 855), that of Abu Ḥanifa (d. 767), and those of ʿAli b. Abi Ṭāleb (d. 661), and Shi‘i dignitaries including Ḥosayn (d. 680), ʿAli’s son and third Shiʿi imam',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '22' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        },
        {
          id: 'q3',
          text: 'Malekšāh had not renounced an interest in Anatolia, seeking an alliance against his Saljuq kinsmen with the Byzantine Emperor Alexius, as well as sending missions under the commanders Borsoq and Buzān against Abu’l-Qāsem.',
          lang: 'en',
          cite: {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'After Malekšāh’s death, however, internal strife began to set in, and the Turkish tribal chiefs’ tendencies to claim a share of the power, and the practice of the Saljuqid sultans to appoint the tutors (atābaks) of their children as provincial governors, who often became enamored of their power and independence, tended to create multiple power centers.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-3'
          }
        }
      ]
    }
  ]
})
