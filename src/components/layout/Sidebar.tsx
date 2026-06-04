
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Layers, 
  CheckSquare, 
  Video, 
  FolderOpen, 
  Users, 
  BarChart2, 
  Settings,
  Hexagon,
  Bell
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNotifications } from '@/context/notification-context';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { name: 'Chat', icon: MessageSquare, href: '/chat' },
  { name: 'Projects', icon: Layers, href: '/projects' },
  { name: 'Tasks', icon: CheckSquare, href: '/tasks' },
  { name: 'Meetings', icon: Video, href: '/meetings' },
  { name: 'Files', icon: FolderOpen, href: '/files' },
  { name: 'Team', icon: Users, href: '/team' },
  { name: 'Notifications', icon: Bell, href: '/notifications' },
  { name: 'Analytics', icon: BarChart2, href: '/analytics' },
  { name: 'Settings', icon: Settings, href: '/settings' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { unreadCount } = useNotifications();

  return (
    <aside className="w-64 bg-card border-r flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-2">
        <div className="bg-primary p-2 rounded-xl">
          <Hexagon className="text-primary-foreground h-6 w-6" />
        </div>
        <span className="font-headline text-2xl font-bold tracking-tight text-primary">TeamFlow</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                  : "text-muted-foreground hover:bg-accent hover:text-primary"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn("h-5 w-5", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary")} />
                <span className="font-medium">{item.name}</span>
              </div>
              {item.name === 'Notifications' && unreadCount > 0 && (
                <span className={cn(
                  "h-5 min-w-[20px] rounded-full text-[10px] font-bold flex items-center justify-center px-1.5",
                  isActive ? "bg-white text-primary" : "bg-primary text-white"
                )}>
                  {unreadCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-muted/50 rounded-xl p-4 border border-border/50">
          <p className="text-xs text-muted-foreground mb-2">Team Plan</p>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold">Pro Workspace</span>
            <span className="text-[10px] bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">Active</span>
          </div>
          <div className="w-full bg-border rounded-full h-1.5">
            <div className="bg-primary h-1.5 rounded-full w-3/4"></div>
          </div>
          <p className="text-[10px] text-muted-foreground mt-2">75% capacity used</p>
        </div>
      </div>
    </aside>
  );
}
