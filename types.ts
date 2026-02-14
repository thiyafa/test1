
export interface AppData {
  id: string;
  name: string;
  developer: string;
  icon: string;
  rating: number;
  reviewsCount: string;
  downloads: string;
  description: string;
  screenshots: string[];
  category: string;
  promoUrl: string; 
}

export enum ViewMode {
  DETAIL = 'DETAIL',
  WEBVIEW = 'WEBVIEW'
}

export enum DeviceType {
  ANDROID = 'ANDROID',
  IOS = 'IOS'
}
