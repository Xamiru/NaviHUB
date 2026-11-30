import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'battle-of-the-indus',
  names: [
    { text: 'Battle of the Indus', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1221-08', notAfter: '1221-11' },
        cites: [
          {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['south-asia', 'iran'],
  prominence: 3,
  polities: [
    {
      ref: 'polity:khwarazmian-empire',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:mongol-empire',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '2' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:jalal-al-din-mingburnu',
      role: 'leader',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '2' }
        }
      ]
    },
    {
      ref: 'person:genghis-khan',
      role: 'leader',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '2' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:mongol-invasion-of-the-khwarazmian-empire', rel: 'related' },
    { ref: 'event:jalal-al-din-khwarazmshahs-resistance', rel: 'followed-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'A battle took place on the banks of the Indus, and Jalāl-al-Din escaped the Mongols only by riding his horse across the river either in August-September 1221 or two months later',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsah'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q2',
          text: 'Eastern Persia fell under the rule of a series of Mongol viceroys, who had first of all to cope with the erratic if at times effective counterattacks of Jalāl-al-Dīn, son and successor of the Ḵᵛārazmšāh.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        },
        {
          id: 'q3',
          text: 'He managed to get some 4,000 of his troops safely across the Indus and spent the next three years in India, being involved in negotiations and warfare with local rulers including the ruler of Sind, Nāṣer-al-Din Qubača, but then he made his way to western Persia where his brother Ḡiāṯ-al-Din Piršāh had established himself as a ruler.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsah'
          }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Jalal_al-Din_Khwarazmshah_confronts_Chinggis_Khan_across_the_Indus._Rashid_al-Din%2C_Jami%E2%80%98_al-tawarikh%2C_National_Library_of_Russia%2C_St_Petersburg%2C_MS._Dorn_289%2C_fols._125v%E2%80%93126r.jpg/1280px-thumbnail.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Jalal_al-Din_Khwarazmshah_confronts_Chinggis_Khan_across_the_Indus._Rashid_al-Din,_Jami%E2%80%98_al-tawarikh,_National_Library_of_Russia,_St_Petersburg,_MS._Dorn_289,_fols._125v%E2%80%93126r.jpg',
    credit: { institution: 'National Library of Russia' },
    license: { id: 'public-domain' }
  }
})
