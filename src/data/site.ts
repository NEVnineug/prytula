// Єдине джерело контактних даних. Усі значення взято з чинного сайту prytula.lviv.ua.

export const site = {
  name: 'Prytula Dental Studio',
  nameUa: 'Притула Зубна Студія',
  url: 'https://prytula.lviv.ua',
  founded: 2018,
  phone: '+380970008015',
  phoneDisplay: '+38 097 000 80 15',
  email: 'prytulalviv@gmail.com',
  address: {
    street: 'вул. Виговського, 5Б',
    city: 'Львів',
    district: 'Залізничний район',
    full: 'м. Львів, вул. Виговського, 5Б',
    streetEn: '5B Vyhovskoho St.',
    cityEn: 'Lviv',
    postal: '79000',
    country: 'UA',
  },
  // Маршрут з оригінального сайту (кнопка «Отримати локацію»)
  directionsUrl:
    'https://www.google.com/maps/dir//%D0%BF%D1%80%D0%B8%D1%82%D1%83%D0%BB%D0%B0+%D0%B4%D0%B5%D0%BD%D1%82%D0%B0%D0%BB+%D1%81%D1%82%D1%83%D0%B4%D1%96%D0%BE/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x473ae7be5baf5d59:0xfd5ae36b1f63dd0e',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Prytula+Dental+Studio,+%D0%B2%D1%83%D0%BB.+%D0%92%D0%B8%D0%B3%D0%BE%D0%B2%D1%81%D1%8C%D0%BA%D0%BE%D0%B3%D0%BE+5%D0%91,+%D0%9B%D1%8C%D0%B2%D1%96%D0%B2&z=16&output=embed',
  googleProfileUrl: 'https://g.co/kgs/kcZrZN',
  // Графік: 0 — неділя … 6 — субота. [відкриття, закриття] у годинах (Europe/Kyiv)
  hours: {
    0: null,
    1: [9, 21],
    2: [9, 21],
    3: [9, 21],
    4: [9, 21],
    5: [9, 21],
    6: [9, 15],
  } as Record<number, [number, number] | null>,
  socials: {
    instagram: 'https://instagram.com/prytula.lviv.ua',
    facebook: 'https://www.facebook.com/PrytulaDentalStudio',
    messenger: 'https://m.me/PrytulaDentalStudio',
    telegram: 'https://t.me/prytulalviv',
    viber: 'viber://chat?number=%2B380970008015',
    whatsapp: 'https://api.whatsapp.com/send?phone=380970008015',
  },
  pricesPdf: '/docs/prytula-dental-studio-prices.pdf',
  /**
   * Адреса для відправлення заявок (POST, JSON). Наприклад, Formspree, Make, n8n
   * або власний вебхук Telegram-бота. Поки порожньо — форма відкриває лист
   * на e-mail клініки з уже заповненими даними, тож заявка не загубиться.
   */
  formEndpoint: '',
};

export const telHref = `tel:${site.phone}`;
export const mailHref = `mailto:${site.email}`;
