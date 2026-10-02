import logoSrc from '../assets/logo.png';
import logoDarkSrc  from '../assets/logo_dark.png';

import bannerSrc from '../assets/banner.png';

export const logo = { src: logoSrc, width: 89, height: 50 };

export const logoDark  = { src: logoDarkSrc , width: 89, height: 50 };

export const banner = { src: bannerSrc };

export const navItems = [
  { id: 1, label: 'Девлог', link: '#devlog' },
  { id: 2, label: 'Вики', link: '#wiki' },
  { id: 3, label: 'Форум', link: '#forum' },
];

export const socialLinks = [
  { id: 1, platform: 'Discord', url: 'https://discord.com/invite/d9yuDXqF4r', icon: '' },
  { id: 2, platform: 'Steam', url: 'https://store.steampowered.com/app/4401610/ELIZABETH/', icon: '' },
  { id: 3, platform: 'GitHub', url: 'https://github.com/NotRindik/Elizhabet', icon: '' },
];

export const currentUser = {
  name: 'Рина',
  avatarUrl: 'https://placehold.co/80x80/e0a03c/1b1726?text=R',
  role: 'Автор',
  email: 'rina@example.com',
};

export const stats = [
  { id: 1, title: 'Предметов в вики', value: 48, change: 12, isPositive: true },
  { id: 2, title: 'Постов в девлоге', value: 23, change: 4, isPositive: true },
  { id: 3, title: 'Боссов описано', value: 7, change: 0, isPositive: true },
  { id: 4, title: 'Багов в трекере', value: 15, change: 8, isPositive: false },
];

export const latestPost = { id: 1, title: 'Девлог #23: новая система оружия' };

export const nextDevlogDate = '2026-10-31T18:00:00';
