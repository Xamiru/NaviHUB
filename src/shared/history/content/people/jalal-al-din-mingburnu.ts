import { definePerson } from '../../schema'

export default definePerson({
  id: 'jalal-al-din-mingburnu',
  names: [
    { text: 'Jalal al-Din Mingburnu', lang: 'en', role: 'primary' },
    {
      text: 'Jalāl-al-Din Ḵᵛārazmšāh',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '1' }
        }
      ]
    },
    {
      text: 'Mengübirni',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '1' }
        }
      ]
    },
    { text: 'جلال‌الدین منگبرنی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  died: {
    alts: [
      {
        value: { d: '1231-08' },
        cites: [
          {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '4' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'russia-central-asia'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Khwarazmshah',
      polity: 'polity:khwarazmian-empire',
      start: {
        alts: [
          {
            value: { d: '1220' },
            cites: [
              {
                source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
                loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '1' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1231' },
            cites: [
              {
                source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
                loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '1' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '1' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Jalal_al-Din_Khwarazm-Shah_crossing_the_rapid_Indus_river%2C_escaping_Chinggis_Khan_and_his_army.jpg/1280px-Jalal_al-Din_Khwarazm-Shah_crossing_the_rapid_Indus_river%2C_escaping_Chinggis_Khan_and_his_army.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Jalal_al-Din_Khwarazm-Shah_crossing_the_rapid_Indus_river,_escaping_Chinggis_Khan_and_his_army.jpg',
    credit: { institution: 'British Museum', creator: 'Banwarí Khúrd and Dharm Dás' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'JALĀL-AL-DIN ḴᵛĀRAZMŠĀH (I) MENGÜBIRNI, the last Ḵᵛārazmšāh of the line of Anuštigin Ḡarčaʾi, reigned in 1220-31 as the eldest son and successor of ʿAlāʾ-al-Din Moḥammad.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '1' }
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
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'When his father died on an island off the Caspian coast in December 1220, Jalāl-al-Din and various members of his family made their way via the Mangyshlak peninsula on the eastern side of the Caspian to the Ḵᵛārazmian capital Gorgānj, just before it was invested by the Mongol commanders Čaḡatay and Ögedey in 1221 and destroyed after a lengthy siege',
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
        },
        {
          id: 'q3',
          text: 'In Azarbaijan he expelled the Ildegizid Atabeg Uzbek b. Jahān-Pahlavān (r. 1210-25; see ATĀBAKĀN-E ĀḎARBĀYJĀN) from his capital Tabriz in 1225 before going on in 1226 to invade the Christian kingdom of Georgia, defeating its king, sacking the Georgian capital Tbilisi (Teflis), and massacring its inhabitants',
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
        },
        {
          id: 'q4',
          text: 'He captured the town at last in 1230, but then he had to face the combined forces of the Ayyubid ruler of Diyarbakır al-Malek al-Ašraf I Musā (r. 1229-37) and the Saljuq sultan of Rum ʿAlāʾ-al-Din Kay-Qobād I b. Kay-Ḵosrow (r. 1220-37).',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsah'
          }
        }
      ]
    }
  ]
})
