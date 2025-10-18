
'use client';

import {
  Home,
  ListChecks,
  FileText,
  Settings,
  PanelLeft,
  Search,
  UserPlus,
  Building,
  Building2,
  Landmark,
  Layers,
  ChevronDown,
  Map as MapIcon,
  MapPin,
  Users,
  Shield,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons';
import { UserNav } from '@/components/user-nav';
import { Input } from '@/components/ui/input';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import type { User, UserRole } from '@/lib/types';
import { users } from '@/lib/data';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/tasks', icon: ListChecks, label: 'Tasks' },
  { href: '/reports', icon: FileText, label: 'Reports' },
];

const onboardSubItems = [
  { href: '/onboard/city', icon: Landmark, label: 'City', requiredRole: 'admin' },
  { href: '/onboard/facility', icon: Building2, label: 'Facility' },
  { href: '/onboard/building', icon: Building, label: 'Building' },
  { href: '/onboard/floor', icon: Layers, label: 'Floor' },
  { href: '/map', icon: MapIcon, label: 'Map' },
  { href: '/location', icon: MapPin, label: 'Location' },
  { href: '/staff', icon: Users, label: 'Staff' },
  { href: '/role', icon: Shield, label: 'Role' },
];

const settingsItem = { href: '/settings', icon: Settings, label: 'Settings' };

function AppSidebar() {
  const pathname = usePathname();
  // MOCK: Simulate a logged-in user. We will use 'supervisor' as 'Facility Manager' for now.
  // To test the Super User (admin), change this to 'admin'.
  const currentUserRole: UserRole = 'supervisor'; 
  
  const isOnboardPath = onboardSubItems.some(item => pathname.startsWith(item.href)) || pathname.startsWith('/onboard');

  const visibleOnboardItems = onboardSubItems.filter(item => {
    if (currentUserRole === 'admin') {
      return true; // Admin sees everything
    }
    if (currentUserRole === 'supervisor' && item.requiredRole !== 'admin') {
        return true; // Supervisor sees everything except items requiring admin
    }
    // Add more role logic here if needed
    return !item.requiredRole;
  });


  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo className="size-7 text-primary" />
          <span className="text-lg font-semibold font-headline">FacilityFlow</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
          <SidebarMenuItem asChild>
            <Collapsible defaultOpen={isOnboardPath}>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  className="w-full justify-between"
                  isActive={isOnboardPath}
                  tooltip="Onboard"
                >
                  <div className="flex items-center gap-2">
                    <UserPlus />
                    <span>Onboard</span>
                  </div>
                  <ChevronDown className="size-4 shrink-0 transition-transform duration-200" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent className="data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden">
                <ul className="flex flex-col gap-1 ml-7 pl-2 border-l border-border">
                  {visibleOnboardItems.map((item) => (
                    <li key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === item.href}
                        className="h-8"
                      >
                        <Link href={item.href}>
                          <item.icon />
                          <span>{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </li>
                  ))}
                </ul>
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenuItem>
           <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(settingsItem.href)}
                tooltip={settingsItem.label}
              >
                <Link href={settingsItem.href}>
                  <settingsItem.icon />
                  <span>{settingsItem.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <UserNav />
      </SidebarFooter>
    </Sidebar>
  );
}

function MobileSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  // MOCK: Simulate a logged-in user. We will use 'supervisor' as 'Facility Manager' for now.
  const currentUserRole: UserRole = 'supervisor';
  const isOnboardPath = onboardSubItems.some(item => pathname.startsWith(item.href)) || pathname.startsWith('/onboard');

  const visibleOnboardItems = onboardSubItems.filter(item => {
    if (currentUserRole === 'admin') {
      return true; // Admin sees everything
    }
    if (currentUserRole === 'supervisor' && item.requiredRole !== 'admin') {
        return true; // Supervisor sees everything except items requiring admin
    }
    return !item.requiredRole;
  });

  React.useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <PanelLeft />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="bg-sidebar p-0 w-72">
        <SidebarHeader className="border-b">
          <div className="flex items-center gap-2 p-2">
            <Logo className="size-7 text-primary" />
            <span className="text-lg font-semibold font-headline">FacilityFlow</span>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
            <SidebarMenuItem asChild>
              <Collapsible defaultOpen={isOnboardPath}>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    className="w-full justify-between"
                    isActive={isOnboardPath}
                  >
                     <div className="flex items-center gap-2">
                      <UserPlus />
                      <span>Onboard</span>
                    </div>
                    <ChevronDown className="size-4 shrink-0 transition-transform duration-200" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent className="data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden">
                  <ul className="flex flex-col gap-1 ml-7 pl-2 border-l border-border">
                    {visibleOnboardItems.map((item) => (
                      <li key={item.href}>
                        <SidebarMenuButton
                          asChild
                          isActive={pathname === item.href}
                          className="h-8"
                        >
                          <Link href={item.href}>
                             <item.icon />
                            <span>{item.label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </li>
                    ))}
                  </ul>
                </CollapsibleContent>
              </Collapsible>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(settingsItem.href)}
                >
                  <Link href={settingsItem.href}>
                    <settingsItem.icon />
                    <span>{settingsItem.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </SheetContent>
    </Sheet>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <div className="hidden md:block">
          <AppSidebar />
        </div>
        <main className="flex-1 bg-background">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-card px-4 sm:h-16 sm:px-6">
            <MobileSidebar />
            <div className="relative flex-1 md:grow-0">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
              />
            </div>
            <div className="ml-auto">
              {/* Future actions can go here, like a Theme Toggle */}
            </div>
            <div className="hidden md:block">
              <UserNav />
            </div>
          </header>
          <div className="p-4 sm:p-6">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
}
