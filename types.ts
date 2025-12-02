export enum ViewMode {
  HOME = 'HOME',
  TV = 'TV',
  MESSAGES = 'MESSAGES',
  PHOTOS = 'PHOTOS',
  SETTINGS = 'SETTINGS',
}

export enum MessageType {
  TEXT = 'TEXT',
  PHOTO = 'PHOTO',
  VIDEO = 'VIDEO',
}

export interface Message {
  id: string;
  type: MessageType;
  content: string; // Text body or Image URL
  sender: string;
  timestamp: Date;
  read: boolean;
}

export interface TVChannel {
  id: number;
  name: string;
  category: string;
  image: string;
}

export type RemoteCommand = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT' | 'OK' | 'BACK' | 'HOME' | 'VOL_UP' | 'VOL_DOWN' | 'CH_UP' | 'CH_DOWN';

export interface AppState {
  viewMode: ViewMode;
  messages: Message[];
  currentChannelIndex: number;
  volume: number;
  isTVOn: boolean;
  selectedMenuIndex: number; // For navigation in Home/Menus
}
