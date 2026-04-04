export type Screen = 'onboarding' | 'home' | 'login' | 'cart';

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  isFavorite?: boolean;
}

export interface Promo {
  id: string;
  title: string;
  description: string;
  discount: string;
  image: string;
  color: string;
}

export interface CartItem {
  id: string;
  type: 'hotel' | 'flight';
  title: string;
  subtitle: string;
  price: number;
  image: string;
  quantity: number;
}
