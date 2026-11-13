import pages from './pages.en';

export default {
  ...pages,
  header: {
    home: 'Go to home',
    favorites: 'Favorites',
    themeLight: 'Light',
    themeDark: 'Dark',
    login: 'Log in',
    register: 'Sign up',
    logout: 'Log out',
    menu: 'Menu',
    language: 'Language',
  },
  nav: {
    1: 'Home',
    2: 'Wiki',
    3: 'Forum',
    4: 'About',
    5: 'Users',
    6: 'Tasks',
  },
  user: {
    email: 'Email',
    profile: 'Profile',
    favorites: 'Favorites',
    settings: 'Settings',
  },
  hero: {
    heading: 'ELIZA;BETH: wiki and devlog',
    subheading: 'Items, enemies and development notes for a 2D metroidvania in one place',
    readDevlog: 'Read the devlog',
    timerPrefix: 'Next devlog in:',
    timerDone: 'The new devlog is out!',
    daysShort: 'd',
  },
  panels: {
    about: {
      title: 'About the game',
      subtitle: 'Main sections of the game',
    },
    locations: {
      title: 'Magic',
      subtitle: 'How mana works',
    },
    mechanics: {
      title: 'Mechanics',
    },
    characters: {
      title: 'Characters',
      subtitle: 'Who you will meet in the world',
    },
    bosses: {
      title: 'Enemies',
      subtitle: 'Machines and mutants',
    },
  },
  stats: {
    title: 'Project progress',
    subtitle: 'Changes this week',
    perWeek: 'this week',
  },
  wiki: {
    title: 'Wiki',
    subtitle: 'Items, armor, enemies and characters of the game with descriptions and player ratings',
    loading: 'Loading…',
    empty: 'Nothing found',
    reset: 'Reset filters',
    loadError: 'Failed to load items',
    pageTitle: 'Wiki — ELIZA;BETH',
    pageTitleCategory: 'Wiki: {category} — ELIZA;BETH',
  },
  categories: {
    all: 'All',
    weapon: 'Weapons',
    armor: 'Armor',
    utility: 'Utilities',
    enemy: 'Enemies',
    character: 'Characters',
  },
  search: {
    label: 'Search',
    placeholder: 'Search by name…',
  },
  sort: {
    label: 'Sort by',
    options: {
      default: 'Default',
      'rating-desc': 'Rating: high to low',
      'rating-asc': 'Rating: low to high',
      'title-asc': 'Name: A → Z',
    },
  },
  card: {
    unavailable: 'Unavailable',
    details: 'Details',
  },
  details: {
    close: 'Close',
  },
  pagination: {
    label: 'Catalog pages',
    prev: '← Back',
    next: 'Next →',
  },
  modal: {
    close: 'Close',
  },
  favorite: {
    add: 'Add to favorites',
    remove: 'Remove from favorites',
  },
  rating: {
    label: 'Rating {score} out of 5',
  },
  comments: {
    title: 'Comments',
    placeholder: 'Write a comment…',
    send: 'Send',
    loginRequired: 'Log in to leave a comment',
    loginButton: 'Log in',
  },
  auth: {
    loginTitle: 'Log in',
    registerTitle: 'Register',
    name: 'Name',
    email: 'Email',
    password: 'Password',
    submitLogin: 'Log in',
    submitRegister: 'Create account',
    toRegister: 'No account? Register',
    toLogin: 'Already have an account? Log in',
    defaultRole: 'Player',
    demoNote: 'Demo mode: nothing is sent to a server.',
    errors: {
      name: 'Enter a name (at least 2 characters)',
      email: 'Enter a valid email',
      password: 'Password must be at least 6 characters',
    },
  },
  toast: {
    added: '"{title}" added to favorites',
    removed: '"{title}" removed from favorites',
    welcome: 'Welcome, {name}!',
    loggedOut: 'You have logged out',
  },
  footer: {
    copyright: '© 2026 ELIZA;BETH. All rights reserved',
    catalog: 'Wiki',
    forum: 'Forum',
    about: 'About',
  },
};
