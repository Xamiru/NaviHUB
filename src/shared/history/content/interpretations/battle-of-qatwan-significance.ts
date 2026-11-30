import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'battle-of-qatwan-significance',
  about: ['event:battle-of-qatwan'],
  topic: 'significance',
  framing: {
    id: 'q1',
    text: 'The later years of Sanjar’s rule were marked by nomadic pressures, coming from around the northern and eastern edges of the empire and from within the empire itself, particularly the provinces of Khwarazm and Transoxiana.',
    lang: 'en',
    cite: { source: 'iranica-tor-sanjar', loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '13' } },
    provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
  },
  positions: [
    {
      id: 'a-turning-point-that-shattered-sanjars-power',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Peter B. Golden' },
        { kind: 'scholar', name: 'Svat Soucek' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'Recently scholars such as Peter Golden (p. 368) and Svat Soucek (pp. 99-100) regarded the Battle of Qaṭvān as a turning point which shattered Sanjar’s power.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '16' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        }
      ]
    },
    {
      id: 'a-defeat-sanjars-power-survived',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Deborah G. Tor' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'When the Qara Khitay prevailed in the Battle of Qaṭvān, the Saljuq sultan suffered the first military defeat of his long career. This outcome, however, appears to have been rather the result of discord among Sanjar’s commanders and of the defection of a large number of Qarluq Turkmen from Sanjar’s allied forces to the enemy, than a demonstration of the Qara-Khitay’s military prowess',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '15' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        },
        {
          id: 'q4',
          text: 'However, this theory is belied both by direct statements in the sources (e.g., Rašid-al-Din, II, p. 337) and, more importantly, by the events that occurred in the 12 years between the Battle of Qaṭvān and the downfall of the Saljuq state. Immediately after Sanjar’s defeat, the Khwarazmshah Atsız attacked Khorasan, but fled at the rumour of Sanjar’s approach. Sanjar in turn mounted a successful expedition into Khwarazm, and Atsız renewed his allegiance to the Saljuq sultan',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '16' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        }
      ]
    }
  ],
  researched: '2026-11-21'
})
