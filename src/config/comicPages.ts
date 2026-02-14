import type { ComicPage } from '../types/comic';

export const comicPages: readonly ComicPage[] = [
  {
    id: 1,
    kind: 'title',
    title: 'Маленький комикс о нас',
  },
  {
    id: 2,
    kind: 'image',
    title: 'Гонки',
    imageSrc: '/images/гонки.png',
  },
  {
    id: 3,
    kind: 'image',
    title: 'Завтрак',
    imageSrc: '/images/завтрак.png',
  },
  {
    id: 4,
    kind: 'image',
    title: 'Подъёмник',
    imageSrc: '/images/подъемник.png',
  },
  {
    id: 5,
    kind: 'image',
    title: 'Лонги',
    imageSrc: '/images/лонги.png',
  },
  {
    id: 6,
    kind: 'image',
    title: 'Гуляки',
    imageSrc: '/images/гуляки.png',
  },
  {
    id: 7,
    kind: 'image',
    title: 'Загар',
    imageSrc: '/images/загар.png',
  },
  {
    id: 8,
    kind: 'image',
    title: 'Мы',
    imageSrc: '/images/мы.png',
  },
  {
    id: 9,
    kind: 'question',
    question: 'Будешь моей валентинкой?',
  },
] as const;

