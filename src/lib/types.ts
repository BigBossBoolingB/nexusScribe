import type { LucideIcon } from 'lucide-react';

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  label?: string;
  tooltip?: string;
};

export type NavItemGroup = {
  title: string;
  items: NavItem[];
};
