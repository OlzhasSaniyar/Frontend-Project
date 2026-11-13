import pages from './pages.ru';

export default {
  ...pages,
  header: {
    home: 'На главную',
    favorites: 'Избранное',
    themeLight: 'Светлая',
    themeDark: 'Тёмная',
    login: 'Войти',
    register: 'Регистрация',
    logout: 'Выйти',
    menu: 'Меню',
    language: 'Язык',
  },
  nav: {
    1: 'Главная',
    2: 'Вики',
    3: 'Форум',
    4: 'О проекте',
    5: 'Участники',
    6: 'Задачи',
  },
  user: {
    email: 'Почта',
    profile: 'Профиль',
    favorites: 'Избранное',
    settings: 'Настройки',
  },
  hero: {
    heading: 'ELIZA;BETH: вики и девлог',
    subheading: 'Предметы, враги и заметки о разработке 2D метроидвании в одном месте',
    readDevlog: 'Читать девлог',
    timerPrefix: 'До следующего девлога:',
    timerDone: 'Новый девлог уже вышел!',
    daysShort: 'д',
  },
  panels: {
    about: {
      title: 'Об игре',
      subtitle: 'Основные разделы игры',
    },
    locations: {
      title: 'Магия',
      subtitle: 'Как устроена мана',
    },
    mechanics: {
      title: 'Механики',
    },
    characters: {
      title: 'Персонажи',
      subtitle: 'Кого встретить в мире',
    },
    bosses: {
      title: 'Враги',
      subtitle: 'Машины и мутанты',
    },
  },
  stats: {
    title: 'Прогресс проекта',
    subtitle: 'Изменения за неделю',
    perWeek: 'за неделю',
  },
  wiki: {
    title: 'Вики',
    subtitle: 'Предметы, броня, враги и персонажи игры с описаниями и оценками игроков',
    loading: 'Загрузка…',
    empty: 'Ничего не найдено',
    reset: 'Сбросить фильтры',
    loadError: 'Не удалось загрузить предметы',
    pageTitle: 'Вики — ELIZA;BETH',
    pageTitleCategory: 'Вики: {category} — ELIZA;BETH',
  },
  categories: {
    all: 'Все',
    weapon: 'Оружие',
    armor: 'Броня',
    utility: 'Утилиты',
    enemy: 'Враги',
    character: 'Персонажи',
  },
  search: {
    label: 'Поиск',
    placeholder: 'Поиск по названию…',
  },
  sort: {
    label: 'Сортировка',
    options: {
      default: 'По умолчанию',
      'rating-desc': 'Рейтинг: сначала высокий',
      'rating-asc': 'Рейтинг: сначала низкий',
      'title-asc': 'Название: А → Я',
    },
  },
  card: {
    unavailable: 'Недоступно',
    details: 'Подробнее',
  },
  details: {
    close: 'Закрыть',
  },
  pagination: {
    label: 'Страницы каталога',
    prev: '← Назад',
    next: 'Вперёд →',
  },
  modal: {
    close: 'Закрыть',
  },
  favorite: {
    add: 'Добавить в избранное',
    remove: 'Убрать из избранного',
  },
  rating: {
    label: 'Рейтинг {score} из 5',
  },
  comments: {
    title: 'Комментарии',
    placeholder: 'Напишите комментарий…',
    send: 'Отправить',
    loginRequired: 'Войдите, чтобы оставить комментарий',
    loginButton: 'Войти',
  },
  auth: {
    loginTitle: 'Вход',
    registerTitle: 'Регистрация',
    name: 'Имя',
    email: 'Почта',
    password: 'Пароль',
    submitLogin: 'Войти',
    submitRegister: 'Создать аккаунт',
    toRegister: 'Нет аккаунта? Зарегистрироваться',
    toLogin: 'Уже есть аккаунт? Войти',
    defaultRole: 'Игрок',
    demoNote: 'Демо-режим: данные не отправляются на сервер.',
    errors: {
      name: 'Введите имя (минимум 2 символа)',
      email: 'Введите корректную почту',
      password: 'Пароль — минимум 6 символов',
    },
  },
  toast: {
    added: '«{title}» добавлен в избранное',
    removed: '«{title}» убран из избранного',
    welcome: 'Добро пожаловать, {name}!',
    loggedOut: 'Вы вышли из аккаунта',
  },
  footer: {
    copyright: '© 2026 ELIZA;BETH. Все права защищены',
    catalog: 'Вики',
    forum: 'Форум',
    about: 'О проекте',
  },
};
