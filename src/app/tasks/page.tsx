
'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Plus, Calendar, User, Clock, CheckCircle2, MoreHorizontal, Filter } from 'lucide-react';
import tasksData from '@/data/tasks.json';
import users from '@/data/users.json';
import { cn } from '@/lib/utils';
import { useNotifications } from '@/context/notification-context';
import { useAuth } from '@/context/auth-context';

export default function TasksPage() {
  const [tasks, setTasks] = useState(tasksData);
  const [search, setSearch] = useState('');
  const { addNotification, addActivity } = useNotifications();
  const { user } = useAuth();

  const handleToggleTask = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const isCompleting = t.status !== 'Completed';
        if (isCompleting) {
          addNotification({
            type: 'task',
            title: 'Task Completed',
            content: `You completed "${t.name}"`
          });
          addActivity({
            user: { name: user?.fullName || 'User', avatar: user?.avatar || '' },
            action: 'completed task',
            target: t.name
          });
        }
        return { ...t, status: isCompleting ? 'Completed' : 'In Progress' };
      }
      return t;
    }));
  };

  const filteredTasks = tasks.filter(t => 
    t.name.toLowerCase().includes(search.toLowerCase()) || 
    t.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ProtectedRoute>
      <div className="flex bg-background h-screen">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <TopBar title="Tasks & Todo" />
          
          <div className="p-8 space-y-8 overflow-y-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  className="pl-10 h-11" 
                  placeholder="Search tasks..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Button variant="outline" className="gap-2 h-11">
                  <Filter className="h-4 w-4" /> Filter
                </Button>
                <Button className="gap-2 h-11 shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" /> New Task
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {filteredTasks.map(task => {
                const assignee = users.find(u => u.id === task.assignedTo);
                const isCompleted = task.status === 'Completed';

                return (
                  <Card 
                    key={task.id} 
                    className={cn(
                      "group transition-all hover:shadow-md border-none",
                      isCompleted ? "opacity-60 grayscale bg-muted/30" : "bg-card"
                    )}
                  >
                    <CardContent className="p-4 flex items-center gap-6">
                      <button 
                        onClick={() => handleToggleTask(task.id)}
                        className={cn(
                          "h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all",
                          isCompleted ? "bg-primary border-primary text-white" : "border-muted-foreground/30 hover:border-primary"
                        )}
                      >
                        {isCompleted && <CheckCircle2 className="h-4 w-4" />}
                      </button>
                      
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className={cn("font-bold text-sm", isCompleted && "line-through")}>{task.name}</h4>
                          <Badge className={cn(
                            "text-[8px] uppercase tracking-widest py-0",
                            task.priority === 'High' ? 'bg-destructive/10 text-destructive' : 'bg-muted text-muted-foreground'
                          )}>
                            {task.priority}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1">{task.description}</p>
                      </div>

                      <div className="hidden md:flex items-center gap-8">
                        <div className="flex items-center gap-2">
                          <img src={assignee?.avatar} className="h-6 w-6 rounded-full" alt="" />
                          <span className="text-[10px] font-medium text-muted-foreground">{assignee?.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-muted-foreground w-24">
                          <Calendar className="h-3 w-3" /> {task.dueDate}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-muted-foreground w-20">
                          <Clock className="h-3 w-3" /> 2 days left
                        </div>
                      </div>

                      <button className="text-muted-foreground hover:bg-accent p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="h-5 w-5" />
                      </button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
