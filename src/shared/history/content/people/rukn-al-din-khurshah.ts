import { definePerson } from '../../schema'

export default definePerson({
  id: 'rukn-al-din-khurshah',
  names: [
    { text: 'Rukn al-Din Khurshah', lang: 'en', role: 'primary' },
    {
      text: 'Rokn-al-Din Ḵᵛoršāh',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '13' } }
      ]
    },
    { text: 'رکن‌الدین خورشاه', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  regions: ['iran'],
  roles: ['cleric', 'head-of-state'],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Prise_d%27Alam%C3%BBt_%281256%29.jpeg/1280px-Prise_d%27Alam%C3%BBt_%281256%29.jpeg',
    page: 'https://commons.wikimedia.org/wiki/File:Prise_d%27Alam%C3%BBt_(1256).jpeg',
    credit: { institution: 'Bibliothèque nationale de France', creator: 'Sayf al-Vâhidî' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Ḵᵛoršāh tried to evade the issue and the Mongol leader laid siege to him at Maymūn-dez. He surrendered at the beginning of winter, 654/1256, and the other citadels followed suit, except Gerd Kūh and Lamasar, in spite of Ḵᵛoršāh’s instructions. Though well treated at Hülegü’s court in Qazvīn, he was assassinated the following year on his return from a visit to the court of Möngke Khan that he had made at his own request.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '13' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        }
      ]
    }
  ]
})
