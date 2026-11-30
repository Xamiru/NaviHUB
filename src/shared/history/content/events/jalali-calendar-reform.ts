import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'jalali-calendar-reform',
  names: [
    { text: 'Jalali calendar reform', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'reform',
  start: {
    alts: [
      {
        value: { d: '1075' },
        cites: [
          {
            source: 'iranica-karamati-khayyam-omar-xv-as-astronomer',
            loc: { section: 'KHAYYAM, OMAR xv. AS ASTRONOMER', para: '3' }
          },
          {
            source: 'iranica-karamati-khayyam-omar-xv-as-astronomer',
            loc: { section: 'KHAYYAM, OMAR xv. AS ASTRONOMER', para: '7' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 3,
  places: [
    {
      ref: 'place:isfahan',
      cites: [
        {
          source: 'iranica-hamadani-khayyam-omar-i-life',
          loc: { section: 'KHAYYAM, OMAR i. LIFE', para: '5' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'iranica-karamati-khayyam-omar-xv-as-astronomer',
          loc: { section: 'KHAYYAM, OMAR xv. AS ASTRONOMER', para: '2' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:malik-shah-i',
      role: 'organizer',
      cites: [
        {
          source: 'iranica-karamati-khayyam-omar-xv-as-astronomer',
          loc: { section: 'KHAYYAM, OMAR xv. AS ASTRONOMER', para: '2' }
        }
      ]
    },
    {
      ref: 'person:nizam-al-mulk',
      role: 'organizer',
      cites: [
        {
          source: 'iranica-karamati-khayyam-omar-xv-as-astronomer',
          loc: { section: 'KHAYYAM, OMAR xv. AS ASTRONOMER', para: '2' }
        }
      ]
    },
    {
      ref: 'person:omar-khayyam',
      role: 'participant',
      cites: [
        {
          source: 'iranica-karamati-khayyam-omar-xv-as-astronomer',
          loc: { section: 'KHAYYAM, OMAR xv. AS ASTRONOMER', para: '8' }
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
          text: 'Despite the intrinsic importance of the works of Omar Khayyam in philosophy and in particular mathematics, as well as the worldwide renown of his Rubaiyat, Khayyam certainly owes much of his reputation among Iranians to his role in establishing the Jalāli calendar',
          lang: 'en',
          cite: {
            source: 'iranica-karamati-khayyam-omar-xv-as-astronomer',
            loc: { section: 'KHAYYAM, OMAR xv. AS ASTRONOMER', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/khayyam-omar-xv-as-astronomer'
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
            value: { d: '1075' },
            cites: [
              {
                source: 'iranica-karamati-khayyam-omar-xv-as-astronomer',
                loc: { section: 'KHAYYAM, OMAR xv. AS ASTRONOMER', para: '7' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q2',
        text: 'In this year, Neẓām-al-Molk and sultan Malekšāh summoned a number of the most prominent astronomers, and they placed Nowruz [q.v.] on the first point of Aries [Ḥamal; i.e., the vernal equinox].',
        lang: 'en',
        cite: {
          source: 'iranica-karamati-khayyam-omar-xv-as-astronomer',
          loc: { section: 'KHAYYAM, OMAR xv. AS ASTRONOMER', para: '7' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/khayyam-omar-xv-as-astronomer'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Astrological_Calendar_768_Jalali_Page_1.jpg/1280px-Astrological_Calendar_768_Jalali_Page_1.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Astrological_Calendar_768_Jalali_Page_1.jpg',
    credit: { institution: 'Christie’s' },
    license: { id: 'public-domain' }
  }
})
