export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Photorealistic' | 'Editorial' | 'Visual FX' | 'Tech AI';
  url: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  percentage: number;
  category: 'Core AI' | 'Development' | 'Creative Mastery' | 'Strategy';
  description: string;
}

export interface SocialLink {
  name: string;
  platform: string;
  url: string;
  username: string;
  color: string;
  iconName: string;
}
