import { defineSource } from '../../schema'

export default defineSource({
  id: 'britannica-1911-seljuks',
  type: 'encyclopedia',
  title: 'Seljūks',
  lang: 'en',
  contributors: [
    { name: 'Martin Theodoor Houtsma', role: 'author' }
  ],
  container: 'Encyclopædia Britannica, 11th edition',
  volume: '24',
  publisher: 'Cambridge University Press',
  place: 'Cambridge',
  date: '1911',
  url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Seljuks',
  accessed: '2026-11-20',
  license: { id: 'public-domain' }
})
