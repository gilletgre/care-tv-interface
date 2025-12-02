import { TVChannel } from './types';

export const CHANNELS: TVChannel[] = [
  { id: 1, name: "Nature Zen", category: "Documentary", image: "https://picsum.photos/id/11/800/450" },
  { id: 2, name: "Classic Cinema", category: "Movies", image: "https://picsum.photos/id/12/800/450" },
  { id: 3, name: "News 24", category: "News", image: "https://picsum.photos/id/13/800/450" },
  { id: 4, name: "Sports Live", category: "Sports", image: "https://picsum.photos/id/14/800/450" },
];

export const MENU_ITEMS = [
  { id: 'tv', label: 'Regarder la TV', icon: 'tv', color: 'bg-blue-600' },
  { id: 'messages', label: 'Messages Famille', icon: 'mail', color: 'bg-green-600' },
  { id: 'photos', label: 'Album Photo', icon: 'image', color: 'bg-purple-600' },
  { id: 'settings', label: 'Réglages & Aide', icon: 'settings', color: 'bg-slate-600' },
];

export const MOCK_MESSAGES = [
  {
    id: '1',
    type: 'TEXT',
    content: "Bonjour Papy ! J'espère que tu vas bien. On passe te voir demain avec les enfants.",
    sender: "Sophie",
    timestamp: new Date(Date.now() - 86400000),
    read: true,
  },
  {
    id: '2',
    type: 'PHOTO',
    content: "https://picsum.photos/id/65/600/400",
    sender: "Marc",
    timestamp: new Date(Date.now() - 3600000),
    read: false,
  }
] as const;
