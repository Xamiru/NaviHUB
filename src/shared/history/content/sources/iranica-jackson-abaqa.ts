import { defineSource } from '../../schema'

export default defineSource({
  id: 'iranica-jackson-abaqa',
  type: 'encyclopedia',
  title: 'ABAQA',
  lang: 'en',
  contributors: [
    { name: 'Peter Jackson', role: 'author' }
  ],
  container: 'Encyclopædia Iranica',
  volume: 'I',
  issue: 'Fasc. 1',
  pages: '61-63',
  publisher: 'Encyclopædia Iranica Foundation',
  date: '1982-12-15',
  url: 'https://www.iranicaonline.org/articles/abaqa',
  accessed: '2026-11-20'
})
