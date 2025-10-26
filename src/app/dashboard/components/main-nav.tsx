
"use client";

import Link from "next/link";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  ScanLine,
  History,
  MessageCircle,
  BrainCircuit,
  Users,
  CalendarClock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";

export function MainNav({
  className,
  pathname,
  ...props
}: React.HTMLAttributes<HTMLElement> & { pathname: string }) {
  const { t } = useLanguage();

  const menuItems = [
    {
      href: "/dashboard",
      icon: LayoutDashboard,
      label: t('dashboard'),
    },
    {
      href: "/dashboard/scan",
      icon: ScanLine,
      label: t('scanAnimal'),
    },
    {
      href: "/dashboard/history",
      icon: History,
      label: t('healthHistory'),
    },
    {
      href: "/dashboard/chat",
      icon: MessageCircle,
      label: t('askPashuAI'),
    },
    {
      href: "/dashboard/recommendations",
      icon: BrainCircuit,
      label: t('recommendations'),
    },
    {
      href: "/dashboard/forum",
      icon: Users,
      label: t('forum'),
    },
    {
      href: "/dashboard/vaccinations",
      icon: CalendarClock,
      label: t('vaccinations'),
    },
  ];

  return (
    <nav className={cn("p-2", className)} {...props}>
      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href}>
              <SidebarMenuButton
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  );
}
