# Prytula Dental Studio — сайт

Редизайн сайту [prytula.lviv.ua](https://prytula.lviv.ua/). Статичний сайт на [Astro](https://astro.build/):
швидкий, без клієнтських фреймворків, усі сторінки — готовий HTML.

## Запуск

```bash
npm install
npm run dev       # http://localhost:4321 — режим розробки
npm run build     # збірка в dist/
npm run preview   # перегляд зібраного сайту
```

Потрібен Node.js 18.20+ (рекомендовано 20+).

## Структура

| Шлях | Що там |
| --- | --- |
| `src/data/site.ts` | Контакти, адреса, графік, соцмережі, посилання на PDF-прайс, адреса для відправки форми |
| `src/data/services.ts` | 8 напрямів послуг (назви, описи, ціни «від», фото) |
| `src/data/prices.ts` | Прайс-лист (усі позиції сторінки «Ціни») |
| `src/data/team.ts` | Лікарі та адміністрація: фото, досвід, біографії UA/EN |
| `src/data/nav.ts` | Пункти головного меню й футера |
| `src/pages/` | Сторінки (URL збігаються з оригінальним сайтом: `/breketi`, `/implant`, `/tsiny`…) |
| `src/components/` | Шапка, футер, форма запису, слайдер «до/після», FAQ, прайс тощо |
| `src/styles/global.css` | Дизайн-токени (кольори бренду, типографіка, відступи) і базові стилі |
| `src/scripts/main.ts` | Уся інтерактивність: меню, форма, діалог запису, статус «Відкрито зараз», пошук у прайсі |
| `public/` | favicon, robots.txt, `_redirects`, PDF-прайс |

Ціни, контакти чи склад команди змінюються в `src/data/*` — сторінки оновляться після `npm run build`.

## Форма запису

За замовчуванням (`formEndpoint: ''` у `src/data/site.ts`) форма після перевірки полів пропонує
надіслати вже заповнену заявку у WhatsApp клініки або на e-mail — це працює без сервера.

Щоб заявки приходили напряму, вкажіть у `formEndpoint` адресу обробника (наприклад, Formspree,
Basin, Make/Zapier webhook або власний бекенд). Форма надсилає `POST` з JSON:
`{ name, phone, service, date, message, page }` (коротка форма надсилає `name`, `phone`, `page` і, якщо задано на сторінці, `service`).

## Розгортання

Будь-який статичний хостинг (Netlify, Cloudflare Pages, Vercel, власний сервер): публікується папка `dist/`.
Сторінки збираються як `/breketi.html` і відкриваються за адресою без розширення (`/breketi`).
Файл `public/_redirects` (формат Netlify / Cloudflare Pages) перенаправляє старі шаблонні сторінки
(`/shop`, `/en/about-us` тощо) на актуальні.

## Попередній перегляд на GitHub Pages

Workflow `.github/workflows/pages.yml` збирає сайт і публікує його на
<https://nevnineug.github.io/prytula/> після кожного пушу в `main` або `claude/awesome-lamport-5s0b49`.
Один раз у репозиторії потрібно ввімкнути **Settings → Pages → Source: GitHub Actions**.

Оскільки на Pages сайт відкривається з підпапки `/prytula/`, скрипт `scripts/rebase-dist.mjs`
переписує внутрішні посилання під цей шлях і закриває тестову копію від індексації (`noindex`,
`robots.txt`). Основна збірка `npm run build` для домену prytula.lviv.ua від цього не змінюється.
