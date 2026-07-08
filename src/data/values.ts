import { FiCompass, FiHeart, FiTrendingUp, FiUsers } from 'react-icons/fi';
import type { StatItem, ValueItem, ProcessStep } from '@/types';

export const stats: StatItem[] = [
  { id: 'years', label: 'Years in Business', value: 9 },
  { id: 'projects', label: 'Projects Delivered', value: 240, suffix: '+' },
  { id: 'clients', label: 'Happy Clients', value: 110, suffix: '+' },
  { id: 'awards', label: 'Industry Awards', value: 18 },
];

export const values: ValueItem[] = [
  {
    id: 'craft',
    title: 'Craft Over Trends',
    description: 'We chase the right answer for the brief, not whatever look is popular this quarter.',
    icon: FiCompass,
  },
  {
    id: 'partnership',
    title: 'Real Partnership',
    description: 'We work like an extension of your team, not a vendor that disappears after delivery.',
    icon: FiUsers,
  },
  {
    id: 'craftsmanship',
    title: 'Obsessive Detail',
    description: 'From a single frame to a full campaign, the small decisions get the same attention as the big ones.',
    icon: FiHeart,
  },
  {
    id: 'results',
    title: 'Built to Perform',
    description: 'Every deliverable is judged by whether it moves the metric you actually care about.',
    icon: FiTrendingUp,
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: 'discover',
    timecode: '00:00:00:01',
    title: 'Discover',
    description: 'We start with your goals, audience, and competitive landscape before any concepting begins.',
  },
  {
    id: 'concept',
    timecode: '00:00:14:02',
    title: 'Concept',
    description: 'Our team develops creative directions and presents a clear point of view, not a menu of options.',
  },
  {
    id: 'produce',
    timecode: '00:01:08:14',
    title: 'Produce',
    description: 'Scripts get shot, designs get built, and campaigns get planned — with regular check-ins along the way.',
  },
  {
    id: 'refine',
    timecode: '00:02:22:09',
    title: 'Refine',
    description: 'We edit, retouch, and revise against feedback until the work is ready to represent your brand.',
  },
  {
    id: 'deliver',
    timecode: '00:03:30:00',
    title: 'Deliver & Launch',
    description: 'Final assets ship in every format you need, with launch support if the project requires it.',
  },
];
