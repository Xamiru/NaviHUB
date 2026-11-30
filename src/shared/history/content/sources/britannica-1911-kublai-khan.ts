import { defineSource } from '../../schema'

export default defineSource({
  id: 'britannica-1911-kublai-khan',
  type: 'encyclopedia',
  title: 'Kublai Khan',
  lang: 'en',
  contributors: [
    { name: 'Henry Yule', role: 'author' }
  ],
  container: 'Encyclopædia Britannica, 11th edition',
  volume: '15',
  publisher: 'Cambridge University Press',
  place: 'Cambridge',
  date: '1911',
  url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Kublai_Khan',
  accessed: '2026-11-20',
  license: { id: 'public-domain' }
})
