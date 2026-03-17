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
  LogIn,
  LogOut,
  Library,
  GalleryHorizontal,
  AudioLines,
  BookImage,
  MessageSquareQuote,
  Video,
  Lock,
  Gem,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import type { NavItemGroup } from '@/lib/types';
import { Logo } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from './ui/button';
import { useUser, useAuth } from '@/firebase';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Skeleton } from './ui/skeleton';
import { hasAccess } from '@/lib/tiers';

const navItems: NavItemGroup[] = [
  {
    title: 'Workspace',
    items: [
      {
        title: 'Dashboard',
        href: '/',
        icon: LayoutDashboard,
        tooltip: 'Dashboard',
        tiers: ['free', 'creator', 'pro'],
      },
      {
        title: 'Editor',
        href: '/editor',
        icon: Feather,
        tooltip: 'Manuscript Editor',
        tiers: ['free', 'creator', 'pro'],
      },
       {
        title: 'My Collection',
        href: '/my-collection',
        icon: Library,
        tooltip: 'My Saved Content',
        tiers: ['free', 'creator', 'pro'],
      },
      {
        title: 'Orion Tech',
        href: '/orion-tech',
        icon: Shield,
        tooltip: 'Orion Tech Status',
        tiers: ['free', 'creator', 'pro'],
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
        tiers: ['free', 'creator', 'pro'],
      },
      {
        title: 'Plot Weaver',
        href: '/plot-weaver',
        icon: BrainCircuit,
        tooltip: 'Plot Weaver',
        tiers: ['creator', 'pro'],
      },
      {
        title: 'World Anvil',
        href: '/world-anvil',
        icon: Globe,
        tooltip: 'World Anvil',
        tiers: ['creator', 'pro'],
      },
      {
        title: 'Narrative Analysis',
        href: '/narrative-analysis',
        icon: Search,
        tooltip: 'Narrative Analysis',
        tiers: ['creator', 'pro'],
      },
      {
        title: 'Ingestion',
        href: '/ingestion',
        icon: UploadCloud,
        tooltip: 'Ingest Content',
        tiers: ['creator', 'pro'],
      },
      {
        title: 'Thematic Rewriter',
        href: '/theme-generator',
        icon: Layers,
        tooltip: 'Thematic Rewriter',
        tiers: ['creator', 'pro'],
      },
      {
        title: 'Dialogue Doctor',
        href: '/dialogue-doctor',
        icon: MessageSquareQuote,
        tooltip: 'Dialogue Doctor',
        tiers: ['creator', 'pro'],
      },
      {
        title: 'Book Cover',
        href: '/book-cover',
        icon: BookImage,
        tooltip: 'Book Cover Generator',
        tiers: ['creator', 'pro'],
      },
      {
        title: 'Storyboard Canvas',
        href: '/storyboard-canvas',
        icon: GalleryHorizontal,
        tooltip: 'Storyboard Canvas',
        tiers: ['creator', 'pro'],
      },
      {
        title: 'Audio Lab',
        href: '/audio-lab',
        icon: AudioLines,
        tooltip: 'Audio Lab',
        tiers: ['pro'],
      },
      {
        title: 'Scene to Video',
        href: '/scene-to-video',
        icon: Video,
        tooltip: 'Scene to Video Generator',
        tiers: ['pro'],
      },
    ],
  },
];

function UserProfile() {
  const { user, loading } = useUser();
  const auth = useAuth();

  if (loading) {
    return <Skeleton className="h-8 w-full" />;
  }

  if (!user) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton asChild tooltip={{ children: 'Login', side: 'right' }}>
          <Link href="/login">
            <LogIn />
            <span>Login</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarMenuButton isSubtle asChild tooltip={{ children: 'Profile', side: 'right' }}>
          <button className="gap-2.5">
            <Avatar className="size-7">
              <AvatarImage src={user.photoURL ?? undefined} data-ai-hint="woman face" />
              <AvatarFallback>{user.displayName?.charAt(0) ?? 'A'}</AvatarFallback>
            </Avatar>
            <span className="truncate">{user.displayName ?? 'Author User'}</span>
          </button>
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 mb-2" side="top" align="start">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.displayName}</p>
            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => auth.signOut()}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useUser();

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
                {group.items.map((item) => {
                  const canAccess = hasAccess(user?.subscriptionTier, item.tiers || []);
                  return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={{ children: item.tooltip, side: 'right' }}>
                      <Link href={canAccess ? item.href : '/pricing'}>
                        <item.icon />
                        <span>{item.title}</span>
                        {!canAccess && <Lock className="ml-auto text-muted-foreground" />}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )})}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={{ children: 'Upgrade Plan', side: 'right' }}>
                <Link href="/pricing">
                  <Gem />
                  <span>Upgrade</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={{ children: 'Settings', side: 'right' }}>
                <Link href="#">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <UserProfile />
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
