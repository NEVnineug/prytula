// Клієнтська логіка сайту: меню, статус роботи, анімації появи, форма, діалог,
// слайдер «до/після», пошук у прайсі. Без залежностей.

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ----------------------------------------------------------------------- */
/* Header: стан при скролі, мега-меню, мобільне меню                       */
/* ----------------------------------------------------------------------- */
const header = $('[data-header]');
const actionBar = $('[data-action-bar]');
let lastY = 0;
const onScroll = () => {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 8);
  if (actionBar) {
    const nearBottom = window.innerHeight + y > document.documentElement.scrollHeight - 140;
    actionBar.classList.toggle('is-visible', y > 480 && !nearBottom);
  }
  lastY = y;
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
void lastY;

$$('[data-dropdown]').forEach((item) => {
  const trigger = $<HTMLButtonElement>('.nav__trigger', item)!;
  let timer: number | undefined;
  const open = (v: boolean) => {
    item.classList.toggle('is-open', v);
    trigger.setAttribute('aria-expanded', String(v));
  };
  trigger.addEventListener('click', () => open(!item.classList.contains('is-open')));
  item.addEventListener('pointerenter', (e) => {
    if ((e as PointerEvent).pointerType !== 'mouse') return;
    clearTimeout(timer);
    open(true);
  });
  item.addEventListener('pointerleave', (e) => {
    if ((e as PointerEvent).pointerType !== 'mouse') return;
    timer = window.setTimeout(() => open(false), 160);
  });
  item.addEventListener('keydown', (e) => {
    if ((e as KeyboardEvent).key === 'Escape') {
      open(false);
      trigger.focus();
    }
  });
  item.addEventListener('focusout', (e) => {
    if (!item.contains((e as FocusEvent).relatedTarget as Node)) open(false);
  });
  document.addEventListener('click', (e) => {
    if (!item.contains(e.target as Node)) open(false);
  });
});

const burger = $<HTMLButtonElement>('[data-burger]');
const mobileMenu = $('[data-mobile-menu]');
const setMenu = (v: boolean) => {
  if (!burger || !mobileMenu) return;
  burger.setAttribute('aria-expanded', String(v));
  burger.setAttribute('aria-label', (v ? burger.dataset.labelClose : burger.dataset.labelOpen) ?? '');
  mobileMenu.hidden = !v;
  header?.classList.toggle('is-menu-open', v);
  document.documentElement.style.overflow = v ? 'hidden' : '';
};
burger?.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
mobileMenu?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && burger?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    burger.focus();
  }
});
window.matchMedia('(min-width: 1100px)').addEventListener('change', (m) => m.matches && setMenu(false));

/* ----------------------------------------------------------------------- */
/* Статус «Відкрито зараз» (Europe/Kyiv)                                   */
/* ----------------------------------------------------------------------- */
const HOURS: Record<number, [number, number] | null> = { 0: null, 1: [9, 21], 2: [9, 21], 3: [9, 21], 4: [9, 21], 5: [9, 21], 6: [9, 15] };
const DAY_UK = ['у неділю', 'у понеділок', 'у вівторок', 'у середу', 'у четвер', 'у п’ятницю', 'у суботу'];
const DAY_EN = ['on Sunday', 'on Monday', 'on Tuesday', 'on Wednesday', 'on Thursday', 'on Friday', 'on Saturday'];
const kyivNow = () => {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, mins: Number(get('hour')) * 60 + Number(get('minute')) };
};
const updateStatus = () => {
  const { day, mins } = kyivNow();
  const today = HOURS[day];
  const isOpen = !!today && mins >= today[0] * 60 && mins < today[1] * 60;
  $$('[data-status]').forEach((el) => {
    const en = el.dataset.lang === 'en';
    let text: string;
    if (isOpen) text = en ? `Open now · until ${today![1]}:00` : `Відкрито зараз · до ${today![1]}:00`;
    else if (today && mins < today[0] * 60) text = en ? `Closed · opens today at ${today[0]}:00` : `Зачинено · відкриємося сьогодні о ${today[0]}:00`;
    else {
      let d = (day + 1) % 7;
      while (!HOURS[d]) d = (d + 1) % 7;
      const when = d === (day + 1) % 7 ? (en ? 'tomorrow' : 'завтра') : en ? DAY_EN[d] : DAY_UK[d];
      text = en ? `Closed · opens ${when} at ${HOURS[d]![0]}:00` : `Зачинено · відкриємося ${when} о ${HOURS[d]![0]}:00`;
    }
    el.dataset.open = String(isOpen);
    const t = $('[data-status-text]', el);
    if (t) t.textContent = text;
  });
};
updateStatus();
setInterval(updateStatus, 60_000);

/* ----------------------------------------------------------------------- */
/* Поява блоків під час скролу                                             */
/* ----------------------------------------------------------------------- */
const revealEls = $$('[data-reveal]');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealEls.forEach((el) => io.observe(el));
} else revealEls.forEach((el) => el.classList.add('is-in'));

/* ----------------------------------------------------------------------- */
/* Діалог запису                                                           */
/* ----------------------------------------------------------------------- */
const dialog = $<HTMLDialogElement>('[data-booking-dialog]');
if (dialog && typeof dialog.showModal === 'function') {
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLElement>('[data-booking]');
    if (!a || e.defaultPrevented || (e as MouseEvent).metaKey || (e as MouseEvent).ctrlKey) return;
    e.preventDefault();
    setMenu(false);
    const svc = a.dataset.bookingService;
    const sel = $<HTMLSelectElement>('select[name="service"]', dialog);
    if (sel && svc) sel.value = svc;
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => $<HTMLInputElement>('input[name="name"]', dialog)?.focus(), 60);
  });
  $('[data-dialog-close]', dialog)?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
  });
}

/* ----------------------------------------------------------------------- */
/* Форма запису                                                            */
/* ----------------------------------------------------------------------- */
const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const formatPhone = (raw: string) => {
  let d = raw.replace(/\D/g, '');
  if (d.startsWith('0')) d = '38' + d;
  if (d.startsWith('80')) d = '3' + d;
  // «+380 » уже підставлено при фокусі, а користувач набирає номер із нулем: 097…
  if (d.startsWith('3800')) d = '380' + d.slice(4);
  if (!d.startsWith('380')) return raw;
  d = d.slice(0, 12);
  const p = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter(Boolean);
  return '+' + p.join(' ');
};

$$<HTMLFormElement>('[data-booking-form]').forEach((form) => {
  const en = form.dataset.lang === 'en';
  const msg = {
    name: en ? 'Please enter your name' : 'Вкажіть, будь ласка, ім’я',
    phone: en ? 'Please enter a valid phone number' : 'Вкажіть коректний номер телефону',
    sunday: en ? 'Sunday is a day off — we will offer the nearest date.' : 'Неділя — вихідний. Адміністратор запропонує найближчу дату.',
  };
  const fields = $('[data-form-fields]', form)!;
  const states = $$('[data-state]', form);
  const show = (name: string | null) => {
    fields.hidden = !!name;
    states.forEach((s) => (s.hidden = s.dataset.state !== name));
    const active = states.find((s) => s.dataset.state === name);
    active?.focus({ preventScroll: true });
  };

  const date = $<HTMLInputElement>('[data-date]', form);
  const hint = $('[data-date-hint]', form);
  if (date) {
    date.min = todayISO();
    date.addEventListener('change', () => {
      const day = date.value ? new Date(date.value + 'T12:00:00').getDay() : -1;
      if (hint) hint.textContent = day === 0 ? msg.sunday : '';
    });
  }
  const phone = $<HTMLInputElement>('[data-phone]', form)!;
  phone.addEventListener('focus', () => {
    if (!phone.value) phone.value = '+380 ';
  });
  phone.addEventListener('blur', () => {
    if (phone.value.trim() === '+380') phone.value = '';
  });
  phone.addEventListener('input', () => {
    const pos = phone.selectionStart === phone.value.length;
    phone.value = formatPhone(phone.value);
    if (pos) phone.setSelectionRange(phone.value.length, phone.value.length);
    setError('phone', '');
  });
  const nameInput = $<HTMLInputElement>('input[name="name"]', form);
  nameInput?.addEventListener('input', () => setError('name', ''));

  function setError(field: string, text: string) {
    const input = $<HTMLInputElement>(`[name="${field}"]`, form);
    const out = $(`[data-error-for="${field}"]`, form);
    if (input) input.setAttribute('aria-invalid', text ? 'true' : 'false');
    if (out) out.textContent = text;
  }

  const validate = () => {
    let ok = true;
    let first: HTMLElement | null = null;
    if (nameInput?.required && nameInput.value.trim().length < 2) {
      setError('name', msg.name);
      ok = false;
      first ??= nameInput;
    }
    const digits = phone.value.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      setError('phone', msg.phone);
      ok = false;
      first ??= phone;
    }
    first?.focus();
    return ok;
  };

  const compose = (data: Record<string, string>) => {
    const lines = en
      ? ['Appointment request from prytula.lviv.ua', `Name: ${data.name || '—'}`, `Phone: ${data.phone}`]
      : ['Заявка на візит з сайту prytula.lviv.ua', `Ім’я: ${data.name || '—'}`, `Телефон: ${data.phone}`];
    if (data.service) lines.push(`${en ? 'Service' : 'Послуга'}: ${data.service}`);
    if (data.date) lines.push(`${en ? 'Preferred date' : 'Бажана дата'}: ${data.date.split('-').reverse().join('.')}`);
    if (data.message) lines.push(`${en ? 'Comment' : 'Коментар'}: ${data.message}`);
    return lines.join('\n');
  };

  const submitBtn = $<HTMLButtonElement>('button[type="submit"]', form)!;
  const label = $('[data-submit-label]', submitBtn)!;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const fd = new FormData(form);
    if (String(fd.get('company') || '')) return; // honeypot
    const data: Record<string, string> = {};
    fd.forEach((v, k) => {
      if (k !== 'company') data[k] = String(v).trim();
    });
    data.page = location.pathname;
    const endpoint = form.dataset.endpoint;

    if (!endpoint) {
      const text = compose(data);
      $<HTMLAnchorElement>('[data-send-wa]', form)!.href = `https://api.whatsapp.com/send?phone=${form.dataset.wa}&text=${encodeURIComponent(text)}`;
      $<HTMLAnchorElement>('[data-send-mail]', form)!.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(en ? 'Appointment request' : 'Заявка на візит')}&body=${encodeURIComponent(text)}`;
      show('choose');
      return;
    }
    submitBtn.setAttribute('aria-busy', 'true');
    label.textContent = submitBtn.dataset.sending ?? '';
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      show('success');
    } catch {
      show('error');
    } finally {
      submitBtn.removeAttribute('aria-busy');
      label.textContent = submitBtn.dataset.label ?? '';
    }
  });
  $$('[data-send-wa], [data-send-mail]', form).forEach((a) =>
    a.addEventListener('click', () => {
      setTimeout(() => {
        form.reset();
        show('success');
      }, 400);
    }),
  );
  $$('[data-reset]', form).forEach((b) => b.addEventListener('click', () => show(null)));
});

/* ----------------------------------------------------------------------- */
/* Слайдер «до / після»                                                    */
/* ----------------------------------------------------------------------- */
$$('[data-compare]').forEach((el) => {
  const range = $<HTMLInputElement>('input[type="range"]', el)!;
  const set = (v: number) => el.style.setProperty('--pos', `${v}%`);
  range.addEventListener('input', () => set(Number(range.value)));
  set(Number(range.value));
  // перетягування по всій площі
  let dragging = false;
  const fromEvent = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    const v = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
    range.value = String(Math.round(v));
    set(v);
  };
  el.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('a,button')) return;
    dragging = true;
    el.setPointerCapture(e.pointerId);
    fromEvent(e);
  });
  el.addEventListener('pointermove', (e) => dragging && fromEvent(e));
  el.addEventListener('pointerup', () => (dragging = false));
  el.addEventListener('pointercancel', () => (dragging = false));
});

/* ----------------------------------------------------------------------- */
/* Фільтри (портфоліо, команда)                                            */
/* ----------------------------------------------------------------------- */
$$('[data-filter-group]').forEach((group) => {
  const target = $(group.dataset.filterGroup!)!;
  const buttons = $$<HTMLButtonElement>('button[data-filter]', group);
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      const f = b.dataset.filter!;
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $$('[data-tags]', target).forEach((item) => {
        const show = f === 'all' || item.dataset.tags!.split(' ').includes(f);
        item.hidden = !show;
      });
    }),
  );
});

/* ----------------------------------------------------------------------- */
/* Пошук у прайсі                                                          */
/* ----------------------------------------------------------------------- */
const priceSearch = $<HTMLInputElement>('[data-price-search]');
if (priceSearch) {
  const groups = $$('[data-price-group]');
  const empty = $('[data-price-empty]');
  const count = $('[data-price-count]');
  const norm = (s: string) => s.toLowerCase().replace(/[’'ʼ]/g, '').replace(/ё/g, 'е');
  const run = () => {
    const q = norm(priceSearch.value.trim());
    let total = 0;
    groups.forEach((g) => {
      let n = 0;
      $$('[data-price-item]', g).forEach((row) => {
        const hit = !q || norm(row.textContent || '').includes(q);
        row.hidden = !hit;
        if (hit) n++;
      });
      g.hidden = n === 0;
      total += n;
    });
    if (empty) empty.hidden = total > 0;
    if (count) count.textContent = q ? String(total) : '';
  };
  priceSearch.addEventListener('input', run);
  $('[data-price-clear]')?.addEventListener('click', () => {
    priceSearch.value = '';
    run();
    priceSearch.focus();
  });
}

/* Активний пункт у бічній навігації прайсу */
const tocLinks = $$<HTMLAnchorElement>('[data-toc] a');
if (tocLinks.length && 'IntersectionObserver' in window) {
  const map = new Map(tocLinks.map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          tocLinks.forEach((a) => a.removeAttribute('aria-current'));
          map.get(en.target.id)?.setAttribute('aria-current', 'true');
        }
      }),
    { rootMargin: '-30% 0px -60% 0px' },
  );
  map.forEach((_, id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
}

/* ----------------------------------------------------------------------- */
/* Біо членів команди (розгортання)                                        */
/* ----------------------------------------------------------------------- */
$$<HTMLButtonElement>('[data-bio-toggle]').forEach((b) => {
  const bio = document.getElementById(b.getAttribute('aria-controls')!);
  b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(open));
    bio?.classList.toggle('is-open', open);
    const l = $('[data-bio-label]', b);
    if (l) l.textContent = open ? (b.dataset.less ?? '') : (b.dataset.more ?? '');
  });
});

/* Горизонтальні каруселі: кнопки прокрутки */
$$('[data-carousel]').forEach((wrap) => {
  const track = $('[data-carousel-track]', wrap)!;
  const prev = $<HTMLButtonElement>('[data-carousel-prev]', wrap);
  const next = $<HTMLButtonElement>('[data-carousel-next]', wrap);
  const step = () => (track.firstElementChild as HTMLElement | null)?.getBoundingClientRect().width ?? 300;
  const sync = () => {
    if (prev) prev.disabled = track.scrollLeft < 8;
    if (next) next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
  };
  prev?.addEventListener('click', () => track.scrollBy({ left: -step() - 20, behavior: reduceMotion ? 'auto' : 'smooth' }));
  next?.addEventListener('click', () => track.scrollBy({ left: step() + 20, behavior: reduceMotion ? 'auto' : 'smooth' }));
  track.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
});

/* ----------------------------------------------------------------------- */
/* Лайтбокс для кейсів                                                     */
/* ----------------------------------------------------------------------- */
const lb = $<HTMLDialogElement>('[data-lightbox-dialog]');
if (lb && typeof lb.showModal === 'function') {
  const img = $<HTMLImageElement>('[data-lightbox-img]', lb)!;
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-lightbox]');
    if (!a) return;
    e.preventDefault();
    img.src = a.href;
    img.alt = a.querySelector('img')?.alt ?? '';
    lb.showModal();
    document.documentElement.style.overflow = 'hidden';
  });
  lb.addEventListener('click', (e) => {
    if (e.target !== img) lb.close();
  });
  lb.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    img.removeAttribute('src');
  });
}
