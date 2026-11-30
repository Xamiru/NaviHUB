import { definePerson } from '../../schema'

export default definePerson({
  id: 'al-ghazali',
  names: [
    { text: 'Al-Ghazali', lang: 'en', role: 'primary' },
    {
      text: 'Abū Ḥāmed Moḥammad Ḡazālī',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-watt-gazali-ii-ehya-olum-al-din',
          loc: { section: 'ḠAZĀLĪ, ABŪ ḤĀMED MOḤAMMAD ii. The Eḥyāʾ ʿolum al-dīn.', para: '2' }
        }
      ]
    },
    { text: 'ابو حامد محمد غزالی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1058' },
        cites: [
          { source: 'loc-name-authority-ghazzali', loc: { section: 'Ghazzālī, 1058-1111' } },
          {
            source: 'iranica-watt-gazali-ii-ehya-olum-al-din',
            loc: { section: 'ḠAZĀLĪ, ABŪ ḤĀMED MOḤAMMAD ii. The Eḥyāʾ ʿolum al-dīn.', para: '2' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1111' },
        cites: [
          { source: 'loc-name-authority-ghazzali', loc: { section: 'Ghazzālī, 1058-1111' } },
          {
            source: 'iranica-watt-gazali-ii-ehya-olum-al-din',
            loc: { section: 'ḠAZĀLĪ, ABŪ ḤĀMED MOḤAMMAD ii. The Eḥyāʾ ʿolum al-dīn.', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['scholar', 'cleric', 'writer'],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Al-Ghazali.png',
    page: 'https://commons.wikimedia.org/wiki/File:Al-Ghazali.png',
    credit: { institution: 'John Murray (Claud Field, Mystics and Saints of Islam)' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Rightly regarded as the greatest work of Abū Ḥāmed Ḡazālī (450-505/1058-1111), Eḥyāʾ ʿolūm al-dīn was written after his abandonment of his professorship in Baghdad in 488/1095, while he was devoting himself to the study and practice of Sufism (taṣawwof).',
          lang: 'en',
          cite: {
            source: 'iranica-watt-gazali-ii-ehya-olum-al-din',
            loc: { section: 'ḠAZĀLĪ, ABŪ ḤĀMED MOḤAMMAD ii. The Eḥyāʾ ʿolum al-dīn.', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/gazali-abu-hamed-mohammad'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'The anti-Ismaʿili polemics of the contemporary Sunni establishment, led by Moḥammad Ḡazāli and endorsed by Neẓām-al-Molk, were focused directly against this doctrine of taʿlim, which served as the central teaching of the Nezāri Ismaʿilis.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        }
      ]
    },
    {
      kind: 'works',
      quotes: [
        {
          id: 'q3',
          text: 'The Eḥyāʾ is divided into four quarters and each quarter (robʿ) into ten books, while each book (ketāb) is variously divided according to the subject matter.',
          lang: 'en',
          cite: {
            source: 'iranica-watt-gazali-ii-ehya-olum-al-din',
            loc: { section: 'ḠAZĀLĪ, ABŪ ḤĀMED MOḤAMMAD ii. The Eḥyāʾ ʿolum al-dīn.', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/gazali-abu-hamed-mohammad'
          }
        },
        {
          id: 'q4',
          text: 'Another work of the same author, Kīmīā-ye saʿādat is mainly an abbreviated Persian version of the Eḥyāʾ, though there are some relatively slight differences.',
          lang: 'en',
          cite: {
            source: 'iranica-watt-gazali-ii-ehya-olum-al-din',
            loc: { section: 'ḠAZĀLĪ, ABŪ ḤĀMED MOḤAMMAD ii. The Eḥyāʾ ʿolum al-dīn.', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/gazali-abu-hamed-mohammad'
          }
        }
      ]
    }
  ]
})
