import type { TeamMember } from '@/types';
import HuyImage from '@/assets/Huy_Mouyheng.png';
import BoreyImage from '@/assets/Borey Penglong.jpg';

export const team: TeamMember[] = [
  {
    id: 'mara-lindqvist',
    name: 'Huy Mouyheng',
    role: 'Founder & Creative Director',
    image: HuyImage,
    bio: 'Mouyheng founded QF-Media after a decade directing commercials, and now sets the creative vision across every project.',
    social: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    id: 'devon-okafor',
    name: 'Borey Penglong',
    role: 'Teamwork',
    image: BoreyImage,
    bio: 'Devon leads the production crew from script to final cut, with a background in documentary filmmaking.',
    social: { linkedin: '#', instagram: '#' },
  },
  
];
