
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


const notifications = [
  {
    title: "Foot Rot Alert!",
    description: "High humidity detected. Check your sheep for early signs.",
    time: "15m ago",
    read: false,
    icon: ShieldAlert,
    iconColor: "text-yellow-500",
  },
  {
    title: "New Recommendation",
    description: "AI analysis complete for your new herd.",
    time: "1h ago",
    read: false,
  },
  {
    title: "System Update",
    description: "PashuMitra AI has been updated to v1.2.",
    time: "1d ago",
    read: true,
  },
];


export function UserNav() {
  const unreadCount = notifications.filter(n => !n.read).length;
  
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
              {notifications.map((notification, index) => (
                <div key={index} className={`p-3 border-b text-sm hover:bg-muted ${!notification.read ? 'bg-primary/5' : ''}`}>
                    <div className="flex items-start gap-3">
                      {notification.icon && <notification.icon className={`h-5 w-5 mt-0.5 ${notification.iconColor}`} />}
                      <div className="flex-1">
                        <p className="font-semibold">{notification.title}</p>
                        <p className="text-muted-foreground">{notification.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                      </div>
                      {!notification.read && <div className="h-2.5 w-2.5 rounded-full bg-primary mt-1.5"></div>}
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
              <p className="text-sm font-medium leading-none">Farmer</p>
              <p className="text-xs leading-none text-muted-foreground">
                farmer@example.com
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
