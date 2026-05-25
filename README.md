# GlobalSafe Finance

Легитимный прототип платформы **эскроу и комплаенс-сопровождения** с UI по макету GlobalSafe Finance.

## Принципы

- Все комиссии публикуются в [`/legal/fees`](http://localhost:3000/legal/fees) и показываются **до** подтверждения вывода.
- KYC/AML — пошаговый прогресс, без скрытых блокировок.
- Раздел регуляторов — **только ссылки** на официальные сайты; документы регуляторов не имитируются.
- Админка — операции: выводы, KYC, поддержка, аудит.

## Стек

- **Next.js 15** (App Router) + TypeScript + Tailwind
- **Firebase Firestore** (Google) — схема в [`docs/DATABASE.md`](docs/DATABASE.md)
- **GitHub Actions** — CI + опциональный SSH deploy

## Быстрый старт

```bash
cd globalsafe-finance
cp .env.example .env.local
npm install
npm run dev
```

- Клиент: http://localhost:3000  
- Админка: http://localhost:3000/admin  

Без Firebase работает **демо-store** (in-memory).

## Firebase (Google Cloud)

1. [Firebase Console](https://console.firebase.google.com/) → создать проект.
2. Включить **Authentication** (Email/Google) и **Firestore**.
3. Скопировать web config в `.env.local` (`NEXT_PUBLIC_FIREBASE_*`).
4. Service Account → JSON в `FIREBASE_SERVICE_ACCOUNT_JSON` (одна строка).
5. Deploy rules: `firebase deploy --only firestore:rules` (нужен Firebase CLI).

## API (demo)

| Method | Path | Описание |
|--------|------|----------|
| GET | `/api/user` | Профиль демо-пользователя |
| GET/POST | `/api/withdrawals` | Заявки на вывод (POST требует `feeAcknowledged`) |
| PATCH | `/api/withdrawals/:id` | Статус (admin, заголовок `x-admin-key`) |
| GET/POST | `/api/support` | Чат |
| GET | `/api/fees` | Публичный тариф |
| GET | `/api/admin/audit` | Журнал аудита |

## GitHub

```bash
git remote add origin git@github.com:YOUR_USER/globalsafe-finance.git
git push -u origin main
```

Секреты для deploy workflow: `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY`.

После push проверьте Actions и на сервере: `git log -1 --format=%H` должен совпадать с локальным коммитом.

## Лицензирование (production)

Перед реальными деньгами необходимо:

- Лицензия/партнёрство с банком или МФО в целевой юрисдикции (KZ / МФЦА и т.д.).
- Интеграция с лицензированным PSP (Stripe, локальный эквайер).
- Юридически выверенные оферта и политика PD.
- Регистрация как оператор персональных данных.

Демо **не** принимает реальные платежи.

## Структура

```
src/app/(app)/     # Мобильный UI клиента
src/app/admin/     # Операционная панель
src/app/api/       # REST API
src/lib/fees.ts    # Единый источник тарифа
firebase/          # Firestore rules
```
