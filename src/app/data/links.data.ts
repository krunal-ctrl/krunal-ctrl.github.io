import { IconName } from '../shared/components/icon/icon';

/** Single source of truth for the primary nav - edit here to add/remove/reorder links. */
export interface NavLink {
  path: string;
  label: string;
  icon: IconName;
  exact?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { path: '/', label: 'Home', icon: 'home', exact: true },
  { path: '/blog', label: 'Blog', icon: 'pen' },
  { path: '/projects', label: 'Projects', icon: 'folder' },
  { path: '/about', label: 'About me', icon: 'user' },
];

/** Single source of truth for external/contact links, referenced from header, footer, and page CTAs. */
export const SITE_LINKS = {
  github: 'https://github.com/krunal-ctrl',
  linkedin: 'https://www.linkedin.com/in/krunal-jethva/',
  twitter: 'https://twitter.com/jethva_krunal',
  email: 'krunaljethva90@gmail.com',
  resume: 'Krunal_Jethva_resume.pdf',
  source: 'https://github.com/krunal-ctrl/krunal-ctrl.github.io',
} as const;

/** Social icon row (sidebar bottom + footer). */
export const SOCIAL_LINKS: { url: string; label: string; icon: IconName }[] = [
  { url: `mailto:${SITE_LINKS.email}`, label: 'Email', icon: 'mail' },
  { url: SITE_LINKS.github, label: 'GitHub', icon: 'github' },
  { url: SITE_LINKS.linkedin, label: 'LinkedIn', icon: 'linkedin' },
  { url: SITE_LINKS.twitter, label: 'Twitter / X', icon: 'twitter' },
];
