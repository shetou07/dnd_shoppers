import { LucideIcon } from 'lucide-react';

export interface Store {
  name: string;
  url: string;
  gradient: string;
  isFeatured?: boolean;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface NavItem {
  label: string;
  href: string;
}
