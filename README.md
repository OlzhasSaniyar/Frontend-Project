# ELIZA;BETH — вики, мерч-магазин и плейтест-анкеты

Сайт инди-метроидвании **ELIZA;BETH**: вики по предметам игры, магазин мерча, анкеты для набора на плейтест и личный кабинет. Фронтенд на React, бэкенд на ASP.NET Core с PostgreSQL. Это семестровый проект по курсу фронтенд-разработки, в который вошли ДЗ 9–14.

**Демо:** https://elizabeth.153-80-204-232.sslip.io

---

## Содержание

- [Что умеет сайт](#что-умеет-сайт)
- [Стек](#стек)
- [Архитектура](#архитектура)
- [Структура проекта](#структура-проекта)
- [Запуск локально](#запуск-локально)
- [Тесты](#тесты)
- [Где что лежит: требования ДЗ → код](#где-что-лежит-требования-дз--код)
- [Почему сделано именно так](#почему-сделано-именно-так)
- [API](#api)
- [Деплой](#деплой)

---

## Что умеет сайт

| Раздел | Что есть |
|---|---|
| **Главная** `/` | Анонс, таймер до следующего девлога, новинки магазина, превью вики |
| **Вики** `/wiki`, `/wiki/:id` | Каталог предметов, брони, врагов и персонажей: поиск, фильтры, сортировка, пагинация, карточка предмета с рецептами и галереей |
| **Магазин** `/products`, `/products/:id` | Мерч и цифровые товары: поиск с debounce, фильтр по категории, цене и наличию, сортировка. Все фильтры живут в URL |
| **Корзина** `/cart` | Количество, удаление с подтверждением, итог, оформление заказа на сервере |
| **Избранное** `/favorites` | Товары и предметы вики. У гостя хранится в браузере, у залогиненного на сервере |
| **Плейтест** `/playtest` | Анкеты, которые собирает админ; игроки их заполняют, ответы сохраняются на сервере |
| **Профиль** `/profile/*` | Обзор, история заказов, настройки. Админу дополнительно доступен конструктор анкет и просмотр ответов |
| **Учебные работы** `/labs` | ДЗ 9–11 и витрина UI-паттернов (ДЗ 12–13) |

Интерфейс есть на русском и английском, плюс светлая и тёмная темы.

---

## Стек

**Фронтенд** (`whitepace-landing/`)
- React 19, React Router 7, Vite 8
- Context API + `useReducer` для глобального состояния, без Redux
- prop-types
- Vitest + React Testing Library + jsdom
- ESLint (react-hooks, react-refresh)

**Бэкенд** (`server/`)
- ASP.NET Core 8, minimal API
- Entity Framework Core 8 + Npgsql, PostgreSQL 16
- JWT-авторизация, пароли хешируются BCrypt
- Миграции применяются автоматически при старте

**Инфраструктура**
- VPS на Ubuntu 24.04, Caddy (HTTPS + раздача статики + прокси `/api`), systemd

---

## Архитектура

```mermaid
flowchart LR
    Browser["Браузер<br/>React SPA"] -->|"/ , /products, ..."| Caddy
    Browser -->|"/api/*  (JWT)"| Caddy
    Caddy -->|статика| Dist["/var/www/elizabeth<br/>(vite build)"]
    Caddy -->|reverse proxy| Api["ElizaBeth.Api<br/>ASP.NET Core :5208"]
    Api -->|EF Core| Db[("PostgreSQL<br/>elizabeth")]
```

Внутри фронтенда данные идут так:

```
pages (маршруты)  →  components (UI)  →  context (глобальное состояние)
                                    ↘  hooks (useFetch, useUrlFilters...)  →  services/api.js  →  /api
```

- **`services/api.js`** — единственное место, которое знает про HTTP. Он подставляет JWT и приводит ошибки сервера к одному виду (`ApiError` со `status`, `code` и `fields`).
- **`context/`** — авторизация, корзина, избранное, язык, тема, тосты. Все провайдеры собраны в `AppProviders.jsx`, и этот же файл используют тесты.
- **`pages/`** — по папке на маршрут. Страница собирает данные и раздаёт их компонентам.
- **`components/common/`** — переиспользуемый UI без бизнес-логики.

---

## Структура проекта

```
FrontendProject/
├── whitepace-landing/              фронтенд (React + Vite)
│   ├── public/images/              картинки предметов и товаров
│   └── src/
│       ├── components/
│       │   ├── common/             Button, Input, Select, Modal, Card, Tabs, Toggle,
│       │   │                       Accordion, DataLoader, withLoading, SearchInput,
│       │   │                       CustomInput, Loader, ErrorMessage, EmptyState...
│       │   ├── layout/             MainLayout, PageLayout, Header, Footer, Navigation
│       │   ├── product/            ProductCard, ProductList, ProductFilters, ProductDetails
│       │   ├── cart/               CartItem, CartList, CartSummary
│       │   ├── forms/              LoginForm, RegisterForm, builder/ (конструктор анкет)
│       │   └── wiki/, sections/    блоки вики и главной
│       ├── pages/                  страница = маршрут
│       ├── context/                Auth, Cart (+cartReducer), Favorites, Language, Theme, Toast
│       ├── hooks/                  useFetch, useDebounce, useUrlFilters, useLocalStorage...
│       ├── services/api.js         клиент REST API
│       ├── routes/                 AppRoutes, ProtectedRoute
│       ├── utils/                  форматирование, валидация
│       ├── localization/           тексты ru / en
│       └── tests/                  интеграционные и юнит-тесты
├── server/
│   └── ElizaBeth.Api/
│       ├── Endpoints/              auth, products, favorites, orders, forms
│       ├── Data/                   DbContext, сущности, миграции, сидер демо-данных
│       ├── Auth/                   JWT, политика Admin
│       ├── Contracts/              DTO
│       └── Forms/                  серверная валидация анкет
└── deploy/                         server-setup.sh (разовая настройка VPS), deploy.sh
```

---

## Запуск локально

Понадобятся **Node.js 20+**, **.NET 8 SDK** и **PostgreSQL**.

### 1. Бэкенд

```bash
cd server/ElizaBeth.Api
cp appsettings.Local.example.json appsettings.Local.json
```

Заполни `appsettings.Local.json`. Этот файл в `.gitignore`, секреты в репозиторий не попадут.

| Ключ | Что это |
|---|---|
| `ConnectionStrings:Default` | строка подключения к PostgreSQL. Базу заранее создавать не нужно, миграция создаст её сама, если у юзера есть право CREATEDB |
| `Jwt:Key` | любая случайная строка от 32 символов |
| `Admin:Emails` | почты, которые после регистрации получат права админа (конструктор анкет) |

```bash
dotnet run
```

API поднимется на `http://localhost:5208`, проверка: `GET /api/health` → `{"status":"ok"}`. При первом запуске создадутся таблицы, 12 демо-товаров и одна анкета.

### 2. Фронтенд

```bash
cd whitepace-landing
npm install
npm run dev
```

Открой `http://localhost:5173`. Vite проксирует `/api` на `localhost:5208`, поэтому CORS настраивать не нужно.

### Скрипты

| Команда | Что делает |
|---|---|
| `npm run dev` | дев-сервер |
| `npm run build` | продакшен-сборка в `dist/` |
| `npm test` | тесты в watch-режиме (`npm test -- --run` для однократного прогона) |
| `npm run lint` | ESLint |

---

## Тесты

```bash
cd whitepace-landing
npm test -- --run
```

**105 тестов, 11 файлов.** Сервер в тестах замокан (`src/tests/mockApi.js`), приложение рендерится целиком: с роутером и всеми провайдерами (`src/tests/renderApp.jsx`). Поэтому тесты проверяют сценарии пользователя, а не детали реализации.

| Файл | Что проверяет |
|---|---|
| [`shop.test.jsx`](whitepace-landing/src/tests/shop.test.jsx) | каталог из API, поиск с debounce и запись в URL, фильтр категории, empty state, ошибка + «Повторить», переход на товар и назад, 404 товара, добавление в корзину из каталога и со страницы товара, пересчёт суммы, удаление через модалку, отмена, оформление заказа, гость → `/login` |
| [`auth.test.jsx`](whitepace-landing/src/tests/auth.test.jsx) | регистрация: валидация, reset, успех, «почта занята». Вход: валидация, успех, «Запомнить меня» (localStorage или sessionStorage), неверный пароль. Защищённый профиль: редирект гостя, возврат на исходную страницу после входа, просроченный токен |
| [`routing.test.jsx`](whitepace-landing/src/tests/routing.test.jsx) | все основные страницы открываются, `*` и `/404`, редиректы старых адресов, вложенные маршруты профиля через `Outlet`, раздел анкет закрыт для обычного юзера и открыт для админа |
| [`patterns.test.jsx`](whitepace-landing/src/tests/patterns.test.jsx) | Card, Button, Modal, Tabs, Toggle, Accordion (single и multiple), DataLoader, withLoading, controlled и uncontrolled Input, forwardRef, useImperativeHandle |
| [`reducers.test.js`](whitepace-landing/src/tests/reducers.test.js) | все действия `formReducer`, Undo/Redo, склейка посимвольного ввода в один шаг истории, state reducer pattern, `cartReducer`, валидация полей |
| [`formBuilder.test.jsx`](whitepace-landing/src/tests/formBuilder.test.jsx) | конструктор: добавить поле → изменить → удалить → undo/redo, режим Preview с валидацией, сохранение анкеты админом. Игрок: гостю предлагают войти, отправка ответов, ошибки валидации от сервера |
| `pages/Labs/**/*.test.jsx` | тесты из ДЗ 11 (менеджер задач, список пользователей) |

---

## Где что лежит: требования ДЗ → код

Все пути указаны от `whitepace-landing/src/`.

### ДЗ 12 — продвинутые паттерны компонентов

| Требование | Где |
|---|---|
| Card, Button, Modal, Layout на `children` и props | [`components/common/Card`](whitepace-landing/src/components/common/Card/Card.jsx), [`Button`](whitepace-landing/src/components/common/Button/Button.jsx), [`Modal`](whitepace-landing/src/components/common/Modal/Modal.jsx), [`layout/PageLayout`](whitepace-landing/src/components/layout/PageLayout/PageLayout.jsx) (слоты `header`, `sidebar`, `footer`) |
| Compound component **Tabs** (`Tabs.List / Tab / Panel`) | [`components/common/Tabs/Tabs.jsx`](whitepace-landing/src/components/common/Tabs/Tabs.jsx). Используется на странице товара, в избранном и в конструкторе |
| Compound component **Toggle** | [`components/common/Toggle/Toggle.jsx`](whitepace-landing/src/components/common/Toggle/Toggle.jsx). `Toggle.Button` принимает и функцию `(isOpen) => ...` |
| Render props **DataLoader** | [`components/common/DataLoader/DataLoader.jsx`](whitepace-landing/src/components/common/DataLoader/DataLoader.jsx): `children(data, loading, error, refetch)`. Используется на главной, в избранном и в списке анкет |
| HOC **withLoading** | [`components/common/withLoading/withLoading.jsx`](whitepace-landing/src/components/common/withLoading/withLoading.jsx). Пример: `ProductListWithLoading` в [`pages/Products/ProductsPage.jsx`](whitepace-landing/src/pages/Products/ProductsPage.jsx) |
| Страница с демонстрацией паттернов | [`pages/Labs/UiKit/UiKitPage.jsx`](whitepace-landing/src/pages/Labs/UiKit/UiKitPage.jsx), маршрут `/labs/ui-kit` |
| ⭐ **Accordion** (single и multiple) | [`components/common/Accordion/Accordion.jsx`](whitepace-landing/src/components/common/Accordion/Accordion.jsx). Вживую: FAQ на странице корзины |

### ДЗ 13 — Advanced Form Builder

Реальное применение — **конструктор анкет плейтеста**: админ собирает форму в профиле, игроки заполняют её на `/playtest/:id`, схема и ответы хранятся на сервере.

| Требование | Где |
|---|---|
| FormProvider / FormBuilder / FieldEditor / DynamicField / FormPreview | [`components/forms/builder/`](whitepace-landing/src/components/forms/builder) |
| `useReducer` с `ADD_FIELD`, `REMOVE_FIELD`, `UPDATE_FIELD`, `UPDATE_VALUE`, `RESET_FORM`, `SET_ERRORS` | [`formReducer.js`](whitepace-landing/src/components/forms/builder/formReducer.js) |
| **State reducer pattern** — `<FormProvider reducer={customReducer}>` | [`FormProvider.jsx`](whitepace-landing/src/components/forms/builder/FormProvider.jsx): внешний reducer получает `(state, action, changes)` и может переопределить результат. Пример: `limitFieldsReducer(max)` ограничивает число полей, используется в [`FormEditorPage.jsx`](whitepace-landing/src/pages/Profile/Forms/FormEditorPage.jsx) |
| Controlled и uncontrolled инпуты | [`components/common/Input/Input.jsx`](whitepace-landing/src/components/common/Input/Input.jsx): режим определяется тем, передан `value` или `defaultValue` |
| `forwardRef` + кнопка «Focus search» | [`components/common/SearchInput/SearchInput.jsx`](whitepace-landing/src/components/common/SearchInput/SearchInput.jsx). В магазине клавиша `/` фокусирует поиск через ref |
| `useImperativeHandle` (`focus`, `clear`, `getValue`) | [`components/common/CustomInput/CustomInput.jsx`](whitepace-landing/src/components/common/CustomInput/CustomInput.jsx). Используется в конструкторе: после добавления поля инпут очищается и получает фокус |
| Валидация, режимы Edit / Preview | `validateValues` / `validateSchema` в [`utils/validation.js`](whitepace-landing/src/utils/validation.js), вкладки в [`FormBuilder.jsx`](whitepace-landing/src/components/forms/builder/FormBuilder.jsx). Те же правила дублируются на сервере в `server/ElizaBeth.Api/Forms/FormRules.cs` |
| ⭐ **Undo / Redo** (`past / present / future`) | [`formReducer.js`](whitepace-landing/src/components/forms/builder/formReducer.js). Посимвольный ввод в одно поле склеивается в один шаг истории, чтобы Undo не откатывал по букве |

### ДЗ 14 — Online Store (итоговый проект)

| Требование | Где |
|---|---|
| Маршруты `/`, `/products`, `/products/:id`, `/favorites`, `/cart`, `/profile`, `/profile/orders`, `/profile/settings`, `/login`, `/register`, `/404` | [`routes/AppRoutes.jsx`](whitepace-landing/src/routes/AppRoutes.jsx) |
| MainLayout с Header и Footer | [`components/layout/MainLayout/MainLayout.jsx`](whitepace-landing/src/components/layout/MainLayout/MainLayout.jsx) |
| **ProtectedRoute + вложенные маршруты через Outlet** | [`routes/ProtectedRoute.jsx`](whitepace-landing/src/routes/ProtectedRoute.jsx) (гостя отправляет на `/login` и запоминает, куда он шёл; `requireAdmin` для админки), [`pages/Profile/ProfileLayout.jsx`](whitepace-landing/src/pages/Profile/ProfileLayout.jsx) |
| Слой API | [`services/api.js`](whitepace-landing/src/services/api.js) |
| Кастомные хуки `useFetch`, `useDebounce` | [`hooks/useFetch.js`](whitepace-landing/src/hooks/useFetch.js) (отмена запроса через `AbortController`, `refetch`), [`hooks/useDebounce.js`](whitepace-landing/src/hooks/useDebounce.js) |
| Поиск, фильтры, сортировка, loading / error / empty | [`pages/Products/ProductsPage.jsx`](whitepace-landing/src/pages/Products/ProductsPage.jsx), [`components/product/ProductFilters`](whitepace-landing/src/components/product/ProductFilters/ProductFilters.jsx), [`hooks/useUrlFilters.js`](whitepace-landing/src/hooks/useUrlFilters.js) |
| CartContext | [`context/CartContext.jsx`](whitepace-landing/src/context/CartContext.jsx) + чистый reducer [`context/cartReducer.js`](whitepace-landing/src/context/cartReducer.js) |
| Избранное | [`context/FavoritesContext.jsx`](whitepace-landing/src/context/FavoritesContext.jsx) |
| AuthContext | [`context/AuthContext.jsx`](whitepace-landing/src/context/AuthContext.jsx) |
| Контролируемые формы: input, select, checkbox, radio, валидация, ошибки, reset | [`components/forms/RegisterForm`](whitepace-landing/src/components/forms/RegisterForm/RegisterForm.jsx), [`LoginForm`](whitepace-landing/src/components/forms/LoginForm/LoginForm.jsx), [`pages/Profile/ProfileSettings.jsx`](whitepace-landing/src/pages/Profile/ProfileSettings.jsx) |
| Переиспользуемые Button / Input / Select / Modal / Card / Loader / ErrorMessage / EmptyState | [`components/common/`](whitepace-landing/src/components/common) |
| Обоснованные `memo` / `useMemo` / `useCallback` | см. [ниже](#оптимизации-memo--usememo--usecallback) |
| Тесты RTL + Vitest | [`src/tests/`](whitepace-landing/src/tests), описание в разделе [Тесты](#тесты) |

### ДЗ 9–11 (раздел «Учебные работы»)

| ДЗ | Тема | Где |
|---|---|---|
| 9 | Производительность: список до и после `React.memo`, `useMemo`, `useCallback` | [`pages/Labs/Lab9/`](whitepace-landing/src/pages/Labs/Lab9) (`before/` и `after/`), `/labs/lab9` |
| 10 | Кастомные хуки `useFetch` и `useDebounce` | [`pages/Labs/Users/`](whitepace-landing/src/pages/Labs/Users), `/labs/users` |
| 11 | Тестирование Vitest + RTL | [`pages/Labs/Tasks/`](whitepace-landing/src/pages/Labs/Tasks) и тесты рядом с компонентами, `/labs/tasks` |

---

## Почему сделано именно так

**Один проект вместо отдельных лаб.** ДЗ 14 требует единое приложение, поэтому паттерны из ДЗ 12–13 не лежат мёртвым грузом в демо, а работают в продукте: Tabs на странице товара, Accordion в FAQ корзины, DataLoader на главной, конструктор форм собирает настоящие анкеты. Отдельная витрина `/labs/ui-kit` оставлена, чтобы все паттерны можно было посмотреть в одном месте.

**Настоящий бэкенд, а не fake API.** С сервером появляются вещи, которых нет в моках: истёкший токен, `409 emailTaken`, серверная валидация, пересчёт цены и проверка остатка при заказе. Фронтенд их честно обрабатывает. Цена в заказе всегда считается на сервере, клиенту на слово не верим.

**Фильтры магазина в URL** (`useUrlFilters`). Ссылку на «худи до 15 000 ₸, сначала дешёвые» можно отправить другу, обновить страницу или вернуться назад, и фильтры сохранятся. Значения по умолчанию в URL не пишутся, чтобы адрес оставался коротким.

**Debounce + ключ запроса в `useFetch`.** Запрос уходит через 400 мс после того, как пользователь перестал печатать, а предыдущий отменяется через `AbortController`. Так ответ на старый запрос не может перезаписать результат нового.

**Корзина на `useReducer` + localStorage.** Логика корзины (лимит по остатку, минимум 1 штука, склейка одинаковых товаров) — чистая функция `cartReducer`, её легко тестировать отдельно от React. Корзина переживает перезагрузку страницы.

**Избранное у гостя и у пользователя.** Гость тоже может добавлять в избранное: оно хранится в браузере. После входа избранное синхронизируется с сервером. Обновление оптимистичное, с откатом, если сервер ответил ошибкой.

**«Запомнить меня».** С галочкой токен хранится в `localStorage`, без неё в `sessionStorage` и живёт до закрытия вкладки.

**Права админа задаются конфигом сервера** (`Admin:Emails`), а не флагом, который можно выставить с клиента. На фронте `requireAdmin` только прячет интерфейс, реальная проверка — политика `Admin` на эндпоинтах.

### Оптимизации: memo / useMemo / useCallback

Применены только там, где есть конкретная причина:

| Где | Что | Зачем |
|---|---|---|
| `ProductCard`, `ItemCard` | `React.memo` | Карточек на странице много, а родитель перерисовывается от каждого символа в поиске и от изменений корзины. Без memo пересчитывались бы все карточки |
| `ProductList` | `useCallback` для обработчиков | Чтобы memo у карточек действительно срабатывал: новая функция на каждом рендере ломает сравнение props |
| Провайдеры контекстов (`Auth`, `Cart`, `Favorites`, `FormProvider`) | `useMemo` для `value` и набора действий | Иначе каждый рендер провайдера создаёт новый объект, и перерисовываются все подписчики контекста, то есть почти всё приложение |
| `ProductsPage` | `useMemo` для среза текущей страницы | Список не пересчитывается при рендерах, не связанных с данными или номером страницы. Ключ запроса — строка (`JSON.stringify` параметров), поэтому `useFetch` сравнивает его по значению, и запрос уходит, только когда фильтры действительно изменились |

---

## API

Базовый путь `/api`. 🔒 — нужен JWT (`Authorization: Bearer <token>`), 👑 — нужны права админа.

| Метод | Путь | Описание |
|---|---|---|
| GET | `/health` | проверка, что сервер жив |
| POST | `/auth/register` | регистрация → `{ token, user }`; `409 emailTaken` |
| POST | `/auth/login` | вход → `{ token, user }`; `401 invalidCredentials` |
| GET / PUT | `/auth/me` 🔒 | профиль / обновление профиля |
| GET | `/products?q&category&sort&minPrice&maxPrice&inStock&lang` | каталог с фильтрами |
| GET | `/products/{id}` | товар |
| GET | `/favorites` 🔒 | избранное |
| PUT / DELETE | `/favorites/{kind}/{refId}` 🔒 | добавить / убрать (`kind`: `product` или `item`) |
| GET / POST | `/orders` 🔒 | история заказов / новый заказ (сервер пересчитывает цену и проверяет остаток) |
| GET | `/forms` | опубликованные анкеты |
| GET | `/forms/{id}` | анкета |
| POST | `/forms/{id}/submissions` 🔒 | отправить ответы (валидируются на сервере) |
| GET / POST | `/forms/admin` 👑 | все анкеты с числом ответов / создать |
| PUT / DELETE | `/forms/admin/{id}` 👑 | изменить / удалить |
| GET | `/forms/admin/{id}/submissions` 👑 | ответы на анкету |

Ошибки валидации приходят в формате `ProblemDetails`: `{ errors: { field: ["code"] } }`. Клиент превращает коды в локализованные сообщения.

---

## Деплой

Сайт работает на VPS рядом с другим проектом: свой поддомен, своя база, свой systemd-сервис с лимитом памяти.

**Разовая настройка сервера** (нужен sudo):
```bash
scp deploy/server-setup.sh user@host:
ssh -t user@host "sudo bash ~/server-setup.sh <домен> <почта-админа>"
```
Скрипт ставит ASP.NET Core runtime, создаёт базу и юзера PostgreSQL, генерирует пароль и JWT-ключ (они хранятся только на сервере в `/etc/elizabeth/api.env`), создаёт systemd-сервис и добавляет сайт в Caddy (с бэкапом и проверкой конфига).

**Обновление сайта:**
```bash
DEPLOY_HOST=user@host DEPLOY_DOMAIN=<домен> bash deploy/deploy.sh
```
Скрипт собирает API и фронтенд, заливает их на сервер, перезапускает API и проверяет `/api/health`.

Подробнее про ручную настройку — в [`server/README.md`](server/README.md).
