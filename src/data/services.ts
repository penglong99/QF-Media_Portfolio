import {
  FiFilm,
  FiPenTool,
  FiCamera,
  FiLayout,
  FiShare2,
  FiZap,
} from 'react-icons/fi';
import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'video-production',
    title: 'Video Production',
    shortDescription: 'Cinematic films, commercials, and brand documentaries.',
    description:
      'From concept to color grade, we write, shoot, and edit video that holds attention. Our crews handle everything in-house — scripting, direction, multi-camera shoots, and post-production — so your story stays consistent from the first frame to the last.',
    icon: FiFilm,
    features: ['Brand films & commercials', 'Documentary storytelling', 'Multi-camera production', 'Color grading & sound design'],
    timecode: '00:01',
  },
  {
    id: 'branding-design',
    title: 'Photoeshoots',
    shortDescription: 'Visual systems that make brands instantly recognizable.',
    description:
      'We create stunning photos that capture your personality, emotions, and special moments. From planning the concept to the final edited images, every detail is crafted to deliver timeless memories and professional-quality results.',
    icon: FiPenTool,
    features: ['Logo & visual identity', 'Portrait Photoshoots', 'Professional Photo Editing', 'Graduation & Pre-Wedding Shoots'],
    timecode: '00:02',
  },
  {
    id: 'photography',
    title: 'Photography',
    shortDescription: 'Product, editorial, and campaign photography.',
    description:
      'Our photographers light, shoot, and retouch with a cinematic eye — whether it is a product on a seamless backdrop or a campaign shot on location. Every frame is composed to work across web, print, and social.',
    icon: FiCamera,
    features: ['Product & e-commerce', 'Editorial & lifestyle', 'Event coverage', 'Retouching & art direction'],
    timecode: '00:03',
  },
  {
    id: 'web-digital',
    title: 'Live streaming',
    shortDescription: 'Fast, modern websites built to convert.',
    description:
      'We deliver professional live streaming solutions that ensure your event reaches audiences anywhere in real time. From setup to broadcast, we provide reliable, high-quality streaming for a seamless viewing experience.',
    icon: FiLayout,
    features: ['Multi-Camera Live Streaming', 'Event & Conference Streaming', 'Social Media Live Broadcast', 'Professional Audio & Video Setup'],
    timecode: '00:04',
  },
 
];
