'use client';

import {
  BarChart2,
  Bell,
  HardDrive,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Wrench,
  Zap,
} from 'lucide-react';
import { usePathname } from 'next/navigation';

import { Logo } from '@/components/icons';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from '@/components/ui/sidebar';

const menuItems = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/',
  },
  {
    label: 'Generation',
    icon: Zap,
    path: '/generation',
  },
  {
    label: 'Grid Health',
    icon: ShieldCheck,
    path: '/grid-health',
  },
  {
    label: 'Maintenance',
    icon: Wrench,
    path: '/maintenance',
  },
  {
    label: 'Reports',
    icon: BarChart2,
    path: '/reports',
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Logo className="h-5 w-5" />
          </div>
          <span className="text-base font-semibold text-sidebar-foreground">
            EcoGrid
          </span>
        </div>
      </SidebarHeader>
      <SidebarMenu className="flex-1">
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.path}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.path}
              tooltip={item.label}
            >
              <a href="#">
                <item.icon />
                <span>{item.label}</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Notifications">
                    <a href="#">
                        <Bell />
                        <span>Notifications</span>
                    </a>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Settings">
                    <a href="#">
                        <Settings />
                        <span>Settings</span>
                    </a>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
