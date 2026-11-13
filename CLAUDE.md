# LevelUp Barbershop — frontend

Публічний сайт levelupbalti.com та онлайн-запис. Backend, специфікація і план — у `../levelup`:
- [../levelup/CLAUDE.md](../levelup/CLAUDE.md) — загальні правила;
- [../levelup/docs/spec.md](../levelup/docs/spec.md) — специфікація (публічний API запису: §6.1);
- [../levelup/docs/plan.md](../levelup/docs/plan.md) — план (етапи фронту: 11, 12).

## Стек

Next.js 16 (App Router), React 19, TypeScript, **npm**, next-intl, CSS Modules, framer-motion, swiper, Biome.

## Команди

```bash
npm run dev        # http://localhost:3001 (backend — http://localhost:3000)
npm run lint       # biome check + паритет ключів messages/*.json
npm run check:messages  # лише паритет ключів ru/ro/en
npm run format
npx tsc --noEmit
```

## Змінні оточення (`.env.local`, не комітиться)

- `NEXT_PUBLIC_BOOKING_PROVIDER=easyweek|native` — за замовчуванням `easyweek`.
- `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_BACKEND_URL` — backend для локальної розробки (за замовчуванням production), напр. `http://localhost:3000/api` і `http://localhost:3000`. На backend `FRONTEND_URL` має бути `http://localhost:3001` (CORS).

## Онлайн-запис

- Це секція лендингу `#booking` (`components/Booking/`), а не окрема сторінка. Вона прихована, доки не натиснуто «Записатися» (`BookingProvider` → `BookingSection`); натискання показує секцію й плавно скролить до неї через `react-scroll`, як меню.
- `native`: кнопки `BookingButton` відкривають секцію, віджет EasyWeek не підключається. `easyweek`: кнопки мають клас `booking` (тригер віджета), секції немає.
- Кроки (`lib/booking/state.ts`): салон (прихований, якщо один) → барбер/«будь-який» → послуга → додаткові (пропускається, якщо немає) → дата й час → телефон → ім'я/прізвище/email → підсумок → екран успіху. Стан живе в компоненті `Wizard`, не в URL.
- API-клієнт — `lib/booking/client.ts` (типи в `types.ts`), помилки — `ApiError` з машинним кодом.

## Конвенції

- Сторінки й компоненти — `app/[locale]/...`; компонент = папка з `Component.tsx` + `Component.module.css`.
- Запити до backend — тільки через `app/[locale]/lib/api.ts`; завжди з `locale` і `depth=0`/`select`.
- Порядок імпортів: бібліотеки → власні модулі → стилі.
- Гроші приходять у банах — форматувати через `Intl.NumberFormat(locale, { style: 'currency', currency: 'MDL' })`.
- Телефон нормалізується `libphonenumber-js` (регіон `MD`), але сервер перевіряє його повторно.
- Публічна форма не показує дані наявного клієнта.

## Мультимовність (обов'язково)

- Локалі: `ru` (за замовчуванням), `ro`, `en` (`i18n/routing.ts`).
- Жодних захардкожених рядків в UI — усе через `useTranslations`/`getTranslations`.
- Новий ключ додається одразу в `messages/ru.json`, `ro.json` і `en.json`.
- Коди помилок API (`SLOT_TAKEN`, `PROMO_EXPIRED`…) перекладаються через ключі `errors.*`.
- Перемикач онлайн-запису: `NEXT_PUBLIC_BOOKING_PROVIDER=easyweek|native`.

## Гілки

Уся CRM-робота — лише в гілці `crm` (так само в `../levelup`); `master` не чіпати до запуску.
