export const navigation = [
  { label: 'Проекты', href: '#projects' },
  { label: 'О компании', href: '#about' },
  { label: 'Подход', href: '#approach' },
  { label: 'Контакты', href: '#contact' },
] as const

export const projects = [
  {
    title: 'Дом у леса',
    location: 'Ленинградская область',
    type: 'Частный дом',
    note: 'Реализация',
    image: '/images/project-forest.png',
    imageAlt: 'Современный дом из тёмного дерева среди сосен',
    size: 'wide',
  },
  {
    title: 'Резиденция на склоне',
    location: 'Частная территория',
    type: 'Резиденция',
    note: 'Концепция',
    image: '/images/project-slope.png',
    imageAlt: 'Современная резиденция на травянистом склоне',
    size: 'tall',
  },
  {
    title: 'Дом с внутренним двором',
    location: 'Подмосковье',
    type: 'Частный дом',
    note: 'Реализация',
    image: '/images/project-courtyard.png',
    imageAlt: 'Внутренний двор современного частного дома',
    size: 'wide',
  },
] as const

export const principles = [
  {
    title: 'Контекст',
    text: 'Архитектура учитывает участок, свет, рельеф и окружающую среду.',
  },
  {
    title: 'Функция',
    text: 'Планировка строится вокруг привычек и сценариев жизни владельцев.',
  },
  {
    title: 'Детали',
    text: 'Материалы, пропорции и узлы формируют целостное восприятие дома.',
  },
] as const

export const stages = [
  'Знакомство и задача',
  'Анализ участка',
  'Архитектурная концепция',
  'Проектирование',
  'Строительство',
  'Завершение и передача',
] as const

export const contacts = [
  { label: 'Telegram', value: '@degrahome', href: 'https://t.me/degrahome' },
  { label: 'Email', value: 'hello@degrahome.ru', href: 'mailto:hello@degrahome.ru' },
  { label: 'Телефон', value: '+7 000 000 00 00', href: 'tel:+70000000000' },
] as const
