
'use client';

import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { useNotifications } from '@/context/notification-context';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Bell, 
  CheckCircle2, 
  MessageSquare, 
  Calendar, 
  Layers, 
  Trash2, 
  Check, 
  Clock 
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function NotificationsPage() {
  const { notifications, activities, markAsRead, markAllAsRead, deleteNotification } = useNotifications();

  const getIcon = (type: string) => {
    switch (type) {
      case 'message': return <MessageSquare className="h-4 w-4" />;
      case 'task': return <CheckCircle2 className="h-4 w-4" />;
      case 'meeting': return <Calendar className="h-4 w-4" />;
      case 'project': return <Layers className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  return (
    <ProtectedRoute>
      <div className="flex bg-background h-screen">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <TopBar title="Notification Center" />
          
          <div className="flex-1 overflow-y-auto p-8">
            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Main Notifications List */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-headline font-bold">Recent Alerts</h2>
                  <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-primary hover:bg-primary/5">
                    <Check className="h-4 w-4 mr-2" /> Mark all read
                  </Button>
                </div>

                {notifications.length === 0 ? (
                  <Card className="border-dashed border-2 py-20">
                    <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
                      <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                        <Bell className="h-8 w-8 text-muted-foreground opacity-50" />
                      </div>
                      <p className="text-muted-foreground">All caught up! You have no notifications.</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {notifications.map(n => (
                      <Card 
                        key={n.id} 
                        className={cn(
                          "transition-all border-none shadow-sm",
                          !n.read ? "bg-primary/5 ring-1 ring-primary/20" : "bg-card"
                        )}
                      >
                        <CardContent className="p-4 flex items-start gap-4">
                          <div className={cn(
                            "p-2 rounded-lg shrink-0",
                            n.type === 'message' ? "bg-blue-100 text-blue-600" :
                            n.type === 'task' ? "bg-green-100 text-green-600" :
                            "bg-primary/10 text-primary"
                          )}>
                            {getIcon(n.type)}
                          </div>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-sm">{n.title}</h4>
                              <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                                <Clock className="h-3 w-3" /> {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">{n.content}</p>
                            <div className="flex items-center gap-2 pt-2">
                              {!n.read && (
                                <Button size="sm" variant="outline" className="h-7 text-[10px] px-2" onClick={() => markAsRead(n.id)}>
                                  Mark Read
                                </Button>
                              )}
                              <Button size="sm" variant="ghost" className="h-7 text-[10px] px-2 text-destructive hover:bg-destructive/10" onClick={() => deleteNotification(n.id)}>
                                <Trash2 className="h-3.5 w-3.5 mr-1" /> Delete
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {/* Activity Timeline */}
              <div className="space-y-6">
                <h2 className="text-xl font-headline font-bold">Workspace Activity</h2>
                <div className="relative pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-border">
                  {activities.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">No recent workspace activity.</p>
                  ) : (
                    activities.map(a => (
                      <div key={a.id} className="relative">
                        <div className="absolute -left-[2.35rem] top-1 h-7 w-7 rounded-full bg-background border-4 border-muted flex items-center justify-center overflow-hidden">
                          <img src={a.user.avatar} className="h-full w-full object-cover" alt="" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm">
                            <span className="font-bold">{a.user.name}</span>{' '}
                            <span className="text-muted-foreground">{a.action}</span>{' '}
                            <span className="font-medium">{a.target}</span>
                          </p>
                          <p className="text-[10px] text-muted-foreground">{new Date(a.timestamp).toLocaleTimeString()}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
