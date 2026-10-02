import logoSrc from '../assets/logo.png';
import logoDarkSrc  from '../assets/Logo_dark.png';

import bannerSrc from '../assets/banner.png';
import discordIcon from '../assets/icons/discord.svg';
import steamIcon from '../assets/icons/steam.svg';
import githubIcon from '../assets/icons/github.svg';

export const logo = { src: logoSrc, altText: 'ELIZA;BETH', width: 89, height: 50 };

export const logoDark = { src: logoDarkSrc, altText: 'ELIZA;BETH', width: 89, height: 50 };

export const banner = { src: bannerSrc };

export const navItems = [
  { id: 1, link: '#devlog' },
  { id: 2, link: '#wiki' },
  { id: 3, link: '#forum' },
];

export const socialLinks = [
  { id: 1, platform: 'Discord', url: 'https://discord.com/invite/d9yuDXqF4r', icon: discordIcon },
  { id: 2, platform: 'Steam', url: 'https://store.steampowered.com/app/4401610/ELIZABETH/', icon: steamIcon },
  { id: 3, platform: 'GitHub', url: 'https://github.com/NotRindik/Elizhabet', icon: githubIcon },
];

export const currentUser = {
  avatarUrl: 'https://placehold.co/80x80/e0a03c/1b1726?text=R',
  email: 'rina@example.com',
};

export const stats = [
  { id: 1, value: 48, change: 12, isPositive: true },
  { id: 2, value: 23, change: 4, isPositive: true },
  { id: 3, value: 7, change: 0, isPositive: true },
  { id: 4, value: 15, change: 8, isPositive: false },
];

export const latestPost = { id: 1 };

export const nextDevlogDate = '2026-10-31T18:00:00';
