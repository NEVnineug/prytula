import type { ImageMetadata } from 'astro';
import therapy from '../assets/services/therapy.jpg';
import microscope from '../assets/services/microscope.jpg';
import emergency from '../assets/services/emergency.jpg';
import kids from '../assets/services/kids.jpg';
import orthodontics from '../assets/services/orthodontics.jpg';
import surgery from '../assets/services/surgery.jpg';
import aesthetic from '../assets/services/aesthetic.jpg';
import orthopedics from '../assets/services/orthopedics.jpg';
import type { Specialty } from './team';

export interface Service {
  id: Specialty;
  title: string;
  titleEn: string;
  /** Що входить — коротко, на основі прайсу та описів лікарів з чинного сайту */
  summary: string;
  from: string;
  href: string;
  image: ImageMetadata;
  imageAlt: string;
  sub?: { label: string; href: string }[];
}

// Вісім напрямів — у тому ж порядку, що й у блоці «Стоматологічні послуги та їх вартість».
export const services: Service[] = [
  {
    id: 'therapy',
    title: 'Терапевтична стоматологія',
    titleEn: 'Therapeutic dentistry',
    summary: 'Лікування карієсу, фотополімерні пломби, реставрації, професійна гігієна',
    from: 'від 1 700 грн',
    href: '/terapevtychna-stomatolohiya',
    image: therapy,
    imageAlt: 'Лікарка Prytula Dental Studio проводить терапевтичне лікування пацієнтки',
  },
  {
    id: 'microscope',
    title: 'Лікування зубів під мікроскопом',
    titleEn: 'Treatment under a microscope',
    summary: 'Первинна ендодонтія та перелікування каналів — усе включено у вартість',
    from: 'від 3 000 грн / зуб',
    href: '/likuvannya-pid-mikroskopom',
    image: microscope,
    imageAlt: 'Лікар-ендодонтист працює з дентальним мікроскопом',
  },
  {
    id: 'emergency',
    title: 'Невідкладна стоматологічна допомога',
    titleEn: 'Emergency dental care',
    summary: 'Зняття гострого болю (ургенція), видалення, рентген-діагностика',
    from: '1 000 грн',
    href: '/nevidkladna-dopomoha',
    image: emergency,
    imageAlt: 'Пацієнтка у кріслі стоматолога під час невідкладного прийому',
  },
  {
    id: 'kids',
    title: 'Дитяча стоматологія',
    titleEn: 'Pediatric dentistry',
    summary: 'Лікування молочних зубів, герметизація фісур, фторування, дитяча гігієна',
    from: 'від 500 грн',
    href: '/dytyacha-stomatolohiya',
    image: kids,
    imageAlt: 'Лікарки клініки з маленькими пацієнтами',
  },
  {
    id: 'orthodontics',
    title: 'Ортодонтія',
    titleEn: 'Orthodontics',
    summary: 'Самолігуючі брекет-системи, елайнери CristaLine, пластинки',
    from: 'від 6 000 грн',
    href: '/breketi',
    image: orthodontics,
    imageAlt: 'Усміхнена пацієнтка з брекет-системою',
    sub: [
      { label: 'Брекети', href: '/breketi' },
      { label: 'Елайнери', href: '/aligners' },
    ],
  },
  {
    id: 'surgery',
    title: 'Хірургія та імплантологія',
    titleEn: 'Surgery & implantology',
    summary: 'Видалення будь-якої складності, імпланти Straumann, Alpha Dent, Osstem, кісткова пластика',
    from: 'від 800 грн',
    href: '/implant',
    image: surgery,
    imageAlt: 'Хірург-імплантолог клініки у збільшувальних окулярах',
  },
  {
    id: 'aesthetic',
    title: 'Естетична стоматологія',
    titleEn: 'Aesthetic dentistry',
    summary: 'Кабінетне відбілювання Beyond (США) та домашнє відбілювання в індивідуальних капах',
    from: '5 000 грн',
    href: '/teeth-whitening',
    image: aesthetic,
    imageAlt: 'Процедура відбілювання зубів у кабінеті стоматолога',
  },
  {
    id: 'orthopedics',
    title: 'Ортопедична стоматологія',
    titleEn: 'Prosthodontics',
    summary: 'Коронки, вініри, знімні протези — відновлення форми й функції зубів',
    from: 'від 5 000 грн',
    href: '/ortopedychna-stomatolohiya',
    image: orthopedics,
    imageAlt: 'Модель щелепи з керамічними реставраціями Prytula Dental Studio',
  },
];

export const serviceById = (id: Specialty) => services.find((s) => s.id === id)!;
