import { FiInstagram, FiTwitter, FiLinkedin, FiYoutube } from 'react-icons/fi';
import { FaBehance, FaDribbble } from 'react-icons/fa';
import type { SocialLink } from '@/types';

export const socialLinks: SocialLink[] = [
  { name: 'Instagram', url: 'https://instagram.com', icon: FiInstagram },
  { name: 'Twitter', url: 'https://twitter.com', icon: FiTwitter },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: FiLinkedin },
  { name: 'YouTube', url: 'https://youtube.com', icon: FiYoutube },
  { name: 'Behance', url: 'https://behance.net', icon: FaBehance },
  { name: 'Dribbble', url: 'https://dribbble.com', icon: FaDribbble },
];
