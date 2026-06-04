
'use client';

import React from 'react';
import { Bell, Search, Settings, User, LogOut, Palette, CheckCircle2 } from 'lucide-react';
import { GlobalSearch } from '@/components/ai/GlobalSearch';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/context/auth-context';
import { useNotifications } from '@/context/notification-context';
import { useRouter } from 'next/navigation';

export function TopBar({ title }: { title: string }) {
  const { user, logout } = useAuth();
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const router = useRouter();

  return (
    <header className="h-16 border-b bg-card/50 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-headline font-bold">{title}</h1>
        <Badge variant="outline" className="font-medium bg-background">
          {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </Badge>
      </div>
      
      <div className="flex items-center gap-4">
        <GlobalSearch />
        
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="relative p-2 text-muted-foreground hover:bg-accent rounded-full transition-colors">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-4 w-4 bg-destructive text-[10px] text-white flex items-center justify-center rounded-full border-2 border-background font-bold">
                  {unreadCount}
                </span>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 p-0">
            <DropdownMenuLabel className="p-4 flex justify-between items-center border-b">
              <span>Notifications</span>
              <button onClick={() => router.push('/notifications')} className="text-xs text-primary hover:underline">View All</button>
            </DropdownMenuLabel>
            <div className="max-h-[300px] overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground text-sm">No new notifications</div>
              ) : (
                notifications.map(n => (
                  <DropdownMenuItem key={n.id} className="p-4 flex flex-col items-start gap-1 cursor-pointer border-b last:border-0" onClick={() => markAsRead(n.id)}>
                    <div className="flex justify-between w-full">
                      <span className="font-bold text-xs">{n.title}</span>
                      <span className="text-[10px] text-muted-foreground">{new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{n.content}</p>
                    {!n.read && <Badge className="h-1.5 w-1.5 p-0 bg-primary mt-1" />}
                  </DropdownMenuItem>
                ))
              )}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold border-2 border-background shadow-sm cursor-pointer overflow-hidden">
              {user?.avatar ? <img src={user.avatar} alt={user.fullName} className="h-full w-full object-cover" /> : user?.fullName.charAt(0)}
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="flex flex-col">
              <span className="font-bold">{user?.fullName}</span>
              <span className="text-xs text-muted-foreground font-normal">{user?.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push('/profile')}>
              <User className="mr-2 h-4 w-4" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push('/settings')}>
              <Settings className="mr-2 h-4 w-4" /> Account Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push('/settings?tab=appearance')}>
              <Palette className="mr-2 h-4 w-4" /> Appearance
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive" onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
