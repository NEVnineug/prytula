import { services } from './services';

export const mainNav = [
  { label: 'Послуги', href: '/#services', children: services.map((s) => ({ label: s.title, href: s.href, note: s.from })) },
  { label: 'Ціни', href: '/tsiny' },
  { label: 'Команда', href: '/komanda' },
  { label: 'Роботи', href: '/portfolio' },
  { label: 'Про клініку', href: '/#about' },
  { label: 'Контакти', href: '/kontakty' },
];

export const footerNav = [
  {
    title: 'Послуги',
    links: [
      ...services.map((s) => ({ label: s.title, href: s.href })),
      { label: 'Елайнери CristaLine', href: '/aligners' },
    ],
  },
  {
    title: 'Клініка',
    links: [
      { label: 'Ціни', href: '/tsiny' },
      { label: 'Команда', href: '/komanda' },
      { label: 'Роботи до / після', href: '/portfolio' },
      { label: 'Про клініку', href: '/#about' },
      { label: 'Контакти', href: '/kontakty' },
    ],
  },
];
