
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

const menuItems = [
  {
    href: "/dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
  },
  {
    href: "/dashboard/scan",
    icon: ScanLine,
    label: "Scan Animal",
  },
  {
    href: "/dashboard/history",
    icon: History,
    label: "Health History",
  },
  {
    href: "/dashboard/chat",
    icon: MessageCircle,
    label: "Ask Pashu AI",
  },
  {
    href: "/dashboard/recommendations",
    icon: BrainCircuit,
    label: "Recommendations",
  },
  {
    href: "/dashboard/forum",
    icon: Users,
    label: "Forum",
  },
  {
    href: "/dashboard/vaccinations",
    icon: CalendarClock,
    label: "Vaccinations",
  },
];

export function MainNav({
  className,
  pathname,
  ...props
}: React.HTMLAttributes<HTMLElement> & { pathname: string }) {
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

    