import logoSrc from '../assets/logo.png';
import logoDarkSrc from '../assets/Logo_dark.png';

import bannerSrc from '../assets/banner.png';
import discordIcon from '../assets/icons/discord.svg';
import steamIcon from '../assets/icons/steam.svg';
import githubIcon from '../assets/icons/github.svg';

export const logo = { src: logoSrc, altText: 'ELIZA;BETH', width: 89, height: 50 };

export const logoDark = { src: logoDarkSrc, altText: 'ELIZA;BETH', width: 89, height: 50 };

export const banner = { src: bannerSrc };

export const navItems = [
  { id: 1, link: '/' },
  { id: 2, link: '/wiki' },
  { id: 3, link: '/products' },
  { id: 4, link: '/forum' },
  { id: 5, link: '/playtest' },
  { id: 6, link: '/about' },
];

export const socialLinks = [
  { id: 1, platform: 'Discord', url: 'https://discord.com/invite/d9yuDXqF4r', icon: discordIcon },
  { id: 2, platform: 'Steam', url: 'https://store.steampowered.com/app/4401610/ELIZABETH/', icon: steamIcon },
  { id: 3, platform: 'GitHub', url: 'https://github.com/NotRindik/Elizhabet', icon: githubIcon },
];

export const stats = [
  { id: 1, value: 0, change: 0, isPositive: true },
  { id: 2, value: 0, change: 0, isPositive: true },
  { id: 3, value: 0, change: 0, isPositive: true },
  { id: 4, value: 0, change: 0, isPositive: true },
];

export const latestPost = { id: 1 };

export const nextDevlogDate = '2026-10-31T18:00:00';
