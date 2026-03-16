import type { LucideIcon } from 'lucide-react';

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  label?: string;
  tooltip?: string;
  auth?: boolean; // Can be used to show/hide items based on auth state
};

export type NavItemGroup = {
  title: string;
  items: NavItem[];
};
