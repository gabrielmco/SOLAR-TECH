export interface NavItem {
  label: string;
  href: string;
}

export interface Benefit {
  id: number;
  title: string;
  description: string;
  iconName: 'zap' | 'shield' | 'leaf' | 'headphones';
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  iconName: 'sun' | 'cpu' | 'trending-up';
}