import type { ImageMetadata } from 'astro';
import lyubov from '../assets/team/lyubov-prytula.jpg';
import andriy from '../assets/team/andriy-sloboda.jpg';
import tetyana from '../assets/team/tetyana-fleshar.jpg';
import taras from '../assets/team/taras-tsaryk.jpg';
import daryna from '../assets/team/daryna-zalisko.jpg';
import stepan from '../assets/team/stepan-boychuk.jpg';
import yuliya from '../assets/team/yuliya-lazarevych.jpg';
import semen from '../assets/team/semen-henyk.jpg';
import yaryna from '../assets/team/yaryna-dzyuba.jpg';
import volodymyr from '../assets/team/volodymyr-prytula.jpg';
import olha from '../assets/team/olha-duban.jpg';
import sofiya from '../assets/team/sofiya-bubes.jpg';
import anastasiya from '../assets/team/anastasiya-zaluska.jpg';
import oleh from '../assets/team/oleh-harus.jpg';

export type Specialty =
  | 'therapy'
  | 'microscope'
  | 'emergency'
  | 'kids'
  | 'orthodontics'
  | 'surgery'
  | 'aesthetic'
  | 'orthopedics';

export interface Member {
  id: string;
  name: string;
  nameEn: string;
  role: string;
  roleEn: string;
  experience?: number;
  bio: string;
  bioEn?: string;
  photo: ImageMetadata;
  /** Позиція кадрування фото (object-position) */
  focus?: string;
  group: 'doctor' | 'staff';
  specialties?: Specialty[];
  note?: string;
  noteEn?: string;
}

// Тексти — з розділу «Наша команда» чинного сайту (виправлено лише друкарські помилки).
export const team: Member[] = [
  {
    id: 'lyubov-prytula',
    name: 'Любов Притула',
    nameEn: 'Lyubov Prytula',
    role: 'Головний лікар, засновниця клініки',
    roleEn: 'Head doctor, founder',
    experience: 12,
    bio: 'Засновниця клініки. Сертифікований спеціаліст у загальній, ортопедичній і терапевтичній стоматології. Лікар вищої категорії. Закінчила Українську медичну стоматологічну академію у 2009 році. Оздоровлює зуби як дорослим, так і маленьким пацієнтам. Постійно вдосконалює знання і навички, відвідуючи курси різних напрямів.',
    bioEn:
      'The founder of the clinic. Certified specialist in general, orthopedic and therapeutic dentistry. A doctor of the highest category. She graduated from the Ukrainian Medical Stomatological Academy in 2009. She treats both adult and young patients and constantly improves her knowledge and skills by attending courses in various fields.',
    photo: lyubov,
    focus: '68% 30%',
    group: 'doctor',
    specialties: ['therapy', 'orthopedics', 'kids', 'emergency'],
  },
  {
    id: 'andriy-sloboda',
    name: 'Андрій Слобода',
    nameEn: 'Andriy Sloboda',
    role: 'Хірург-стоматолог, імплантолог',
    roleEn: 'Dental surgeon, implantologist',
    experience: 11,
    bio: 'Досвідчений хірург-імплантолог: виконує надскладні видалення, імплантує трьома системами імплантів провідних світових виробників (Straumann, Osstem, Alpha Dent) на вибір пацієнта. Володіє усіма методиками кісткової пластики. Завжди досягає бажаних результатів у непростій сфері стоматології — хірургії.',
    bioEn:
      'An experienced implant surgeon who performs extremely complex extractions and places implants from 3 of the world’s leading manufacturers (Straumann, Osstem, Alpha Dent) at the patient’s choice. Masters all methods of bone grafting and always achieves the desired results in the difficult field of dental surgery.',
    photo: andriy,
    focus: '50% 20%',
    group: 'doctor',
    specialties: ['surgery', 'emergency'],
  },
  {
    id: 'tetyana-fleshar',
    name: 'Тетяна Флешар',
    nameEn: 'Tetyana Fleshar',
    role: 'Лікар-ортодонт',
    roleEn: 'Orthodontist',
    experience: 12,
    bio: 'Досвід лікарем-стоматологом перевищує 12 років, понад 9 з яких інтенсивно займається ортодонтією з періодичним стажуванням на провідних міжнародних навчаннях. Спеціалізується на виправленні прикусу дорослих і наймолодших пацієнтів за допомогою міофункціональних трейнерів, знімної апаратури, брекет-систем, прозорих кап, елайнерів та пластинок.',
    bioEn:
      'Experience as a dentist exceeds 12 years, more than 9 of which are intensively devoted to orthodontics with regular internships at leading international trainings. Specializes in bite correction for adults and the youngest patients using myofunctional trainers, removable appliances, braces, clear trays, aligners and plates.',
    photo: tetyana,
    focus: '50% 18%',
    group: 'doctor',
    specialties: ['orthodontics', 'kids'],
  },
  {
    id: 'taras-tsaryk',
    name: 'Тарас Царик',
    nameEn: 'Taras Tsaryk',
    role: 'Лікар-стоматолог, ендодонтист',
    roleEn: 'Dentist, endodontist',
    experience: 11,
    bio: 'Основа його роботи — грамотне та професійне ведення терапевтичних, ендодонтичних та ортопедичних пацієнтів. Постійно вдосконалює навички лікування каналів зі збільшенням на всеукраїнських виставках. Лікує зуби з мікроскопом та в бінокулярах.',
    bioEn:
      'The basis of his work is competent and professional management of therapeutic, endodontic and orthopedic patients. He constantly improves his skills in magnified root canal treatment at all-Ukrainian exhibitions. Treats teeth with a microscope and binocular loupes.',
    photo: taras,
    focus: '50% 18%',
    group: 'doctor',
    specialties: ['therapy', 'microscope', 'orthopedics'],
  },
  {
    id: 'daryna-zalisko',
    name: 'Дарина Заліско',
    nameEn: 'Daryna Zalisko',
    role: 'Терапевт дорослий та дитячий, пародонтолог-гігієніст',
    roleEn: 'Adult and pediatric therapist, periodontist-hygienist',
    experience: 6,
    bio: 'Основа її роботи — грамотне та професійне терапевтичне ведення дорослих і маленьких пацієнтів. Профілактика у вигляді професійної гігієни для попередження пародонтиту та уроки індивідуальної гігієни. Правильний і виправданий вибір щодо відбілювання зубів. Складання пародонтологічної карти і плану лікування, проведення різних типів кюретажу.',
    bioEn:
      'The basis of her work is competent and professional therapeutic management of adults and young patients. Preventive professional hygiene to prevent periodontitis and personal hygiene lessons. Correct and justified choice regarding teeth whitening. Compiling a periodontal chart and treatment plan, carrying out various types of curettage.',
    photo: daryna,
    focus: '50% 16%',
    group: 'doctor',
    specialties: ['therapy', 'kids', 'aesthetic'],
  },
  {
    id: 'stepan-boychuk',
    name: 'Степан Бойчук',
    nameEn: 'Stepan Boychuk',
    role: 'Лікар-стоматолог, ендодонтист',
    roleEn: 'Dentist, endodontist',
    experience: 11,
    bio: 'Проводить ендодонтичне лікування — лікування кореневих каналів під мікроскопом. Береться за дуже складні випадки: видалення уламків інструментів із каналів, закриття перфорацій зуба, проходження складних і склерозованих каналів.',
    bioEn:
      'Performs endodontic treatment (root canal treatment under a microscope). Treats very difficult cases: retrieval of broken instruments, closure of tooth perforations and negotiation of difficult and sclerosed canals.',
    photo: stepan,
    focus: '50% 16%',
    group: 'doctor',
    specialties: ['microscope', 'therapy'],
  },
  {
    id: 'yuliya-lazarevych-krushelnytska',
    name: 'Юлія Лазаревич-Крушельницька',
    nameEn: 'Yuliya Lazarevych-Krushelnytska',
    role: 'Лікар-стоматолог, терапевт дорослий та дитячий',
    roleEn: 'Dentist, adult and pediatric therapist',
    experience: 11,
    bio: 'Спеціалізується на терапевтичній, дитячій стоматології та естетичній реставрації. Постійно всебічно розвивається, бере участь у стоматологічних конференціях і стежить за інноваціями у стоматології.',
    bioEn:
      'Specializes in therapeutic and pediatric dentistry and aesthetic restoration. Regularly participates in dental conferences and constantly follows dental innovations.',
    photo: yuliya,
    focus: '50% 18%',
    group: 'doctor',
    specialties: ['therapy', 'kids', 'aesthetic'],
  },
  {
    id: 'semen-henyk',
    name: 'Семен Геник',
    nameEn: 'Semen Henyk',
    role: 'Лікар-стоматолог, ендодонтист',
    roleEn: 'Dentist, endodontist',
    experience: 10,
    bio: 'Спеціалізується на терапевтичній, ендодонтичній (лікування кореневих каналів під мікроскопом) та естетичній стоматології. Регулярно бере участь у стоматологічних конференціях і постійно стежить за інноваціями у стоматології.',
    bioEn:
      'Specializes in therapeutic, endodontic (root canal treatment under a microscope) and aesthetic dentistry. Regularly participates in dental conferences and constantly follows innovations in the dental field.',
    photo: semen,
    focus: '50% 20%',
    group: 'doctor',
    specialties: ['therapy', 'microscope', 'aesthetic'],
    note: 'Тимчасово не приймає — захищає Україну від ворога',
    noteEn: 'Temporarily not seeing patients — defending Ukraine',
  },
  {
    id: 'yaryna-dzyuba',
    name: 'Ярина Дзюба',
    nameEn: 'Yaryna Dzyuba',
    role: 'Адміністратор',
    roleEn: 'Administrator',
    bio: 'Ярина завжди зустрічає пацієнтів з усмішкою. Професійно допоможе у вирішенні вашого питання, запише на візит, зорієнтує щодо часу і вартості та обов’язково нагадає про лікування за день до нього. Завжди підтримає до і після стоматологічних процедур. Має досвід асистування, тож чітко розуміє всі етапи лікування в усіх напрямах стоматології.',
    bioEn:
      'Yaryna always greets patients with a smile. She will professionally help you solve your problem, book you for a visit, guide you on time and cost, and remind you about your treatment the day before. She also has assisting experience, which gives her a clear understanding of all aspects of dental treatment.',
    photo: yaryna,
    focus: '50% 14%',
    group: 'staff',
  },
  {
    id: 'volodymyr-prytula',
    name: 'Володимир Притула',
    nameEn: 'Volodymyr Prytula',
    role: 'Менеджер-адміністратор',
    roleEn: 'Administrator manager',
    bio: 'Робота менеджера-адміністратора — це забезпечення функціонування клініки на всіх рівнях: від дзвінка пацієнту до замовлення необхідних матеріалів та інструментів. Володимир запише вас на прийом, нагадає про візит, запитає про самопочуття і завжди готовий допомогти з питаннями щодо стоматологічного прийому.',
    bioEn:
      'The job of a manager-administrator is to ensure the functioning of the clinic at all levels, from the call to the patient to ordering the necessary materials and tools. Volodymyr will book your appointment, remind you about it, ask about your well-being and is always ready to help.',
    photo: volodymyr,
    focus: '50% 16%',
    group: 'staff',
  },
  {
    id: 'olha-duban',
    name: 'Ольга Дубан',
    nameEn: 'Olha Duban',
    role: 'Асистент лікаря-стоматолога',
    roleEn: 'Dental assistant',
    bio: 'Асистент лікаря-стоматолога з досвідом невідкладної допомоги. Завжди готова подбати про ваше комфортне перебування у кріслі стоматолога. Медсестра, з якою приємно працювати лікарям і лікуватися пацієнтам.',
    bioEn:
      'Dental assistant with emergency care experience. Always ready to make your stay in the dentist’s chair comfortable.',
    photo: olha,
    focus: '50% 16%',
    group: 'staff',
  },
  {
    id: 'sofiya-bubes',
    name: 'Софія Бубес',
    nameEn: 'Sofiya Bubes',
    role: 'Асистент лікаря-стоматолога',
    roleEn: 'Dental assistant',
    bio: 'Асистент лікаря-стоматолога з досвідом невідкладної допомоги. Завжди готова подбати про ваше комфортне перебування у кріслі стоматолога. Медсестра, з якою приємно працювати лікарям і лікуватися пацієнтам.',
    bioEn:
      'Dental assistant with emergency care experience. Always ready to make your stay in the dentist’s chair comfortable.',
    photo: sofiya,
    focus: '50% 14%',
    group: 'staff',
  },
  {
    id: 'anastasiya-zaluska',
    name: 'Анастасія Залуська',
    nameEn: 'Anastasiya Zaluska',
    role: 'Асистент лікаря-стоматолога',
    roleEn: 'Dental assistant',
    bio: 'Асистент лікаря-стоматолога з досвідом невідкладної допомоги. Завжди готова подбати про ваше комфортне перебування у кріслі стоматолога. Медсестра, з якою приємно працювати лікарям і лікуватися пацієнтам.',
    bioEn:
      'Dental assistant with emergency care experience. Always ready to make your stay in the dentist’s chair comfortable.',
    photo: anastasiya,
    focus: '50% 14%',
    group: 'staff',
  },
  {
    id: 'oleh-harus',
    name: 'Олег Гарус',
    nameEn: 'Oleh Harus',
    role: 'Асистент лікаря-стоматолога',
    roleEn: 'Dental assistant',
    bio: 'Асистент лікаря-стоматолога з досвідом невідкладної допомоги. Завжди готовий подбати про ваше комфортне перебування у кріслі стоматолога. Асистент, з яким приємно працювати лікарям і лікуватися пацієнтам.',
    bioEn:
      'Dental assistant with emergency care experience. Always ready to make your stay in the dentist’s chair comfortable.',
    photo: oleh,
    focus: '50% 14%',
    group: 'staff',
  },
];

export const doctors = team.filter((m) => m.group === 'doctor');
export const staff = team.filter((m) => m.group === 'staff');
export const doctorsFor = (s: Specialty) => doctors.filter((d) => d.specialties?.includes(s));

export const pluralYears = (n: number) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return `${n} рік`;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} роки`;
  return `${n} років`;
};
