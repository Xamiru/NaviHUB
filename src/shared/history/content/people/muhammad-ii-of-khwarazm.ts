import { definePerson } from '../../schema'

export default definePerson({
  id: 'muhammad-ii-of-khwarazm',
  names: [
    { text: 'Muhammad II of Khwarazm', lang: 'en', role: 'primary' },
    {
      text: 'ʿAlāʾ-al-Din Moḥammad',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    { text: 'علاءالدین محمد خوارزمشاه', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  died: {
    alts: [
      {
        value: { d: '1220-12' },
        cites: [
          {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'russia-central-asia'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Khwarazmshah',
      polity: 'polity:khwarazmian-empire',
      end: {
        alts: [
          {
            value: { d: '1220-12' },
            cites: [
              {
                source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
                loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '2' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } },
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '2' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Mort_de_Muhammad_Hw%C3%A2razmsh%C3%A2h.jpeg/1280px-Mort_de_Muhammad_Hw%C3%A2razmsh%C3%A2h.jpeg',
    page: 'https://commons.wikimedia.org/wiki/File:Mort_de_Muhammad_Hw%C3%A2razmsh%C3%A2h.jpeg',
    credit: { institution: 'Bibliothèque nationale de France', creator: 'Sayf al-Vâhidî' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In 1218 the Central Asian empire of the Qara Khitay, which had briefly been ruled by one of Čengīz’s old enemies from Mongolia, Küchlüg (Kūčlok) of the Naimans, was overrun. This brought the Mongols face to face with the empire of ʿAlāʾ-al-Dīn Moḥammad, the Ḵᵛārazmšāh.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'The Ḵᵛārazmšāh, for reasons which remain hard to fathom, failed to meet the Mongols in battle, instead distributing his vast army uselessly in small packets, as city garrisons. He fled, pursued by a Mongol detachment, and died on the Āšūrāda island in the Caspian.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        }
      ]
    }
  ]
})
