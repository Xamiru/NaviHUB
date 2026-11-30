import { defineSource } from '../../schema'

export default defineSource({
  id: 'britannica-1911-crusades',
  type: 'encyclopedia',
  title: 'Crusades',
  lang: 'en',
  contributors: [
    { name: 'Ernest Barker', role: 'author' }
  ],
  container: 'Encyclopædia Britannica, 11th edition',
  volume: '7',
  publisher: 'Cambridge University Press',
  place: 'Cambridge',
  date: '1911',
  url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades',
  accessed: '2026-11-21',
  license: { id: 'public-domain' }
})
