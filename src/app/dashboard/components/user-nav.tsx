
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, LogOut, Bell, ShieldAlert } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Link from "next/link";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection } from "firebase/firestore";
import { cn } from "@/lib/utils";

const getSeverityClass = (severity: string) => {
  switch (severity?.toLowerCase()) {
    case 'high':
      return 'text-red-500';
    case 'medium':
      return 'text-yellow-500';
    case 'low':
      return 'text-blue-500';
    default:
      return 'text-gray-500';
  }
};

export function UserNav() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const alertsQuery = useMemoFirebase(() => {
    // Only query for alerts if the user is loaded and authenticated
    if (!firestore || isUserLoading || !user) return null;
    return collection(firestore, 'alerts');
  }, [firestore, user, isUserLoading]);

  const { data: notifications, isLoading: areAlertsLoading } = useCollection(alertsQuery);
  const unreadCount = notifications?.filter(n => !(n as any).read).length || 0;
  
  return (
    <div className="flex items-center gap-2">
       <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 justify-center p-0">{unreadCount}</Badge>
            )}
            <span className="sr-only">Open notifications</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-80 p-0">
            <div className="p-3 font-medium border-b">Notifications</div>
            <div className="flex flex-col">
              {(areAlertsLoading || isUserLoading) && <div className="p-4 text-sm text-muted-foreground">Loading...</div>}
              {!(areAlertsLoading || isUserLoading) && notifications?.length === 0 && <div className="p-4 text-sm text-muted-foreground">No new notifications.</div>}
              {notifications?.map((notification: any) => (
                <div key={notification.id} className={cn("p-3 border-b text-sm hover:bg-muted", !notification.read && "bg-primary/5")}>
                    <div className="flex items-start gap-3">
                      <ShieldAlert className={cn("h-5 w-5 mt-0.5", getSeverityClass(notification.severity))} />
                      <div className="flex-1">
                        <p className="font-semibold">{notification.title}</p>
                        <p className="text-muted-foreground">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{new Date(notification.createdAt?.toDate()).toLocaleTimeString()}</p>
                      </div>
                      {!notification.read && <div className="h-2.5 w-2.5 rounded-full bg-primary mt-1.5 shrink-0"></div>}
                    </div>
                </div>
              ))}
            </div>
            <div className="p-2">
              <Button variant="ghost" size="sm" className="w-full">View All Notifications</Button>
            </div>
        </PopoverContent>
      </Popover>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://picsum.photos/seed/avatar/100/100" alt="@farmer" data-ai-hint="farmer portrait" />
              <AvatarFallback>FA</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{user ? user.email || 'Farmer' : 'Guest'}</p>
              <p className="text-xs leading-none text-muted-foreground">
                {user ? user.email : 'Not logged in'}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
