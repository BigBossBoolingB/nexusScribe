'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Feather,
  Wand2,
  BrainCircuit,
  Search,
  UploadCloud,
  Settings,
  PanelLeft,
  Shield,
  Globe,
  Layers,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import type { NavItemGroup } from '@/lib/types';
import { Logo } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from './ui/button';

const navItems: NavItemGroup[] = [
  {
    title: 'Workspace',
    items: [
      {
        title: 'Dashboard',
        href: '/',
        icon: LayoutDashboard,
        tooltip: 'Dashboard',
      },
      {
        title: 'Editor',
        href: '/editor',
        icon: Feather,
        tooltip: 'Manuscript Editor',
      },
      {
        title: 'Orion Tech',
        href: '/orion-tech',
        icon: Shield,
        tooltip: 'Orion Tech Status',
      },
    ],
  },
  {
    title: 'AI Tools',
    items: [
      {
        title: 'Character Forge',
        href: '/character-forge',
        icon: Wand2,
        tooltip: 'Character Forge',
      },
      {
        title: 'Plot Weaver',
        href: '/plot-weaver',
        icon: BrainCircuit,
        tooltip: 'Plot Weaver',
      },
      {
        title: 'World Anvil',
        href: '/world-anvil',
        icon: Globe,
        tooltip: 'World Anvil',
      },
      {
        title: 'Narrative Analysis',
        href: '/narrative-analysis',
        icon: Search,
        tooltip: 'Narrative Analysis',
      },
      {
        title: 'Ingestion',
        href: '/ingestion',
        icon: UploadCloud,
        tooltip: 'Ingest Content',
      },
      {
        title: 'Theme Generator',
        href: '/theme-generator',
        icon: Layers,
        tooltip: 'AI Theme Generator',
      },
    ],
  },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="shrink-0" asChild>
              <Link href="/">
                <Logo className="size-6 text-primary" />
              </Link>
            </Button>
            <span className="font-headline text-lg font-semibold">Nexus Scribe</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          {navItems.map((group) => (
            <SidebarGroup key={group.title}>
              <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                      tooltip={{ children: item.tooltip, side: 'right' }}
                    >
                      <Link href={item.href}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                tooltip={{ children: 'Settings', side: 'right' }}
              >
                <Link href="#">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={{ children: 'Profile', side: 'right' }}>
                <Link href="#" className="gap-2.5">
                  <Avatar className="size-7">
                    <AvatarImage src="https://picsum.photos/seed/user-avatar/100/100" data-ai-hint="woman face" />
                    <AvatarFallback>AU</AvatarFallback>
                  </Avatar>
                  <span className="truncate">Author User</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-start border-b bg-background/80 px-4 backdrop-blur-sm md:hidden">
            <SidebarTrigger>
              <PanelLeft />
            </SidebarTrigger>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
