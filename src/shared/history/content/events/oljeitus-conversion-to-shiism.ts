import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'oljeitus-conversion-to-shiism',
  names: [
    { text: 'Öljeitü’s conversion to Shiism', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'religious',
  start: {
    alts: [
      {
        value: { d: '1307-12', approx: true, notAfter: '1308-02' },
        cites: [
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 3,
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
        }
      ]
    },
    {
      ref: 'polity:mamluk-sultanate',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:oljeitu',
      role: 'leader',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:founding-of-soltaniyeh', rel: 'related' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Öljeytü built his mausoleum there, one of the pinnacles of Il-khanid architecture in Persia. In the winter of 1307-08 he declared his allegiance to the Shiʿites, and during the following years he made efforts to enforce this belief among the Muslims of his kingdom.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q2',
          text: 'Some Mamluk sources report that Öljeytü renounced his Shiʿite faith towards his death, but this is probably no more than wishful thinking on their (and their patrons’) part.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q3',
          text: 'This “conversion” certainly fueled the enmity of the Mamluks, and perhaps Öljeytü’s adoption of this faith was indirectly influenced by this ongoing conflict.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q4',
          text: 'However, he has no time for Shiʿites such as Saʿd-al-Din Āvaji, whom he calls an extreme rāfeżi who incited Öljeitü to Shiʿism',
          lang: 'en',
          cite: {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hamd-allah-mostawfi'
          }
        }
      ]
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/Silver_Coin_of_%C3%96ljait%C3%BC_%28Obverse%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Silver_Coin_of_%C3%96ljait%C3%BC_(Obverse).jpg',
    credit: { creator: 'Muhammad Arif Soomro' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
