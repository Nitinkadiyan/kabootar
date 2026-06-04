"use client"

import { Sidebar } from '@/components/layout/Sidebar';
import { GlobalSearch } from '@/components/ai/GlobalSearch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Plus, 
  MoreHorizontal, 
  Search, 
  Filter, 
  Calendar as CalendarIcon, 
  MessageSquare, 
  Paperclip,
  Clock,
  LayoutGrid,
  List
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import tasksData from '@/data/tasks.json';
import users from '@/data/users.json';
import { useState } from 'react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const columns = ['Backlog', 'In Progress', 'Review', 'Completed'];

export default function BoardPage() {
  const [tasks, setTasks] = useState(tasksData);

  const moveTask = (taskId: string, newStatus: string) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
    // TODO: ASP.NET Core update task status call
  };

  return (
    <div className="flex bg-background h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 border-b flex items-center justify-between px-8 bg-card/50 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-headline font-bold">TeamFlow Redesign</h2>
            <Badge className="bg-primary/10 text-primary border-primary/20">65% Progress</Badge>
          </div>
          
          <div className="flex items-center gap-3">
            <GlobalSearch />
            <div className="flex items-center bg-muted/30 rounded-lg p-1">
              <button className="p-1.5 bg-background shadow-sm rounded transition-all"><LayoutGrid className="h-4 w-4 text-primary" /></button>
              <button className="p-1.5 hover:bg-background/50 rounded transition-all text-muted-foreground"><List className="h-4 w-4" /></button>
            </div>
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" /> New Task
            </Button>
          </div>
        </header>

        {/* Board Toolbar */}
        <div className="px-8 py-4 border-b flex items-center justify-between bg-card/20">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                className="pl-9 pr-4 py-1.5 rounded-lg border bg-background text-sm w-64 focus:ring-2 focus:ring-primary/20 outline-none"
                placeholder="Search tasks..."
              />
            </div>
            <div className="h-4 w-px bg-border"></div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="gap-1.5 py-1 px-3 cursor-pointer hover:bg-accent transition-colors">
                <Filter className="h-3 w-3" /> Priority
              </Badge>
              <Badge variant="outline" className="gap-1.5 py-1 px-3 cursor-pointer hover:bg-accent transition-colors">
                <CalendarIcon className="h-3 w-3" /> Due Date
              </Badge>
            </div>
          </div>

          <div className="flex -space-x-2">
            {users.map(u => (
              <img key={u.id} src={u.avatar} className="h-7 w-7 rounded-full border-2 border-background shadow-sm hover:scale-110 transition-transform cursor-pointer" title={u.name} alt={u.name} />
            ))}
            <div className="h-7 w-7 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[10px] font-bold">+5</div>
          </div>
        </div>

        {/* Kanban Area */}
        <ScrollArea className="flex-1">
          <div className="p-8 flex gap-6 h-full min-h-[calc(100vh-180px)]">
            {columns.map(col => (
              <div key={col} className="w-80 shrink-0 flex flex-col gap-4">
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm tracking-tight">{col}</h3>
                    <Badge variant="secondary" className="h-5 min-w-[20px] p-0 flex items-center justify-center text-[10px]">
                      {tasks.filter(t => t.status === col).length}
                    </Badge>
                  </div>
                  <button className="p-1 hover:bg-accent rounded text-muted-foreground">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-4 flex-1">
                  {tasks.filter(t => t.status === col).map(task => {
                    const assignee = users.find(u => u.id === task.assignedTo);
                    return (
                      <Card key={task.id} className="border-none shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group">
                        <CardContent className="p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <Badge className={cn(
                              "text-[9px] font-bold tracking-wider uppercase px-2 py-0.5",
                              task.priority === 'High' ? 'bg-destructive/10 text-destructive border-destructive/20' : 
                              task.priority === 'Medium' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 
                              'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
                            )} variant="outline">
                              {task.priority}
                            </Badge>
                            <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-accent rounded">
                              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                            </button>
                          </div>
                          
                          <h4 className="font-bold text-sm leading-snug">{task.name}</h4>
                          <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>
                          
                          <div className="flex items-center gap-3 pt-2">
                            <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium">
                              <MessageSquare className="h-3 w-3" /> 4
                            </div>
                            <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium">
                              <Paperclip className="h-3 w-3" /> 2
                            </div>
                            <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium ml-auto">
                              <Clock className="h-3 w-3" /> 2d
                            </div>
                          </div>

                          <div className="pt-3 border-t flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <img src={assignee?.avatar} className="h-6 w-6 rounded-full border shadow-sm" alt={assignee?.name} />
                              <span className="text-[10px] font-bold text-muted-foreground">{assignee?.name.split(' ')[0]}</span>
                            </div>
                            {col !== 'Completed' && (
                              <button 
                                onClick={() => moveTask(task.id, columns[columns.indexOf(col) + 1])}
                                className="text-[10px] font-bold text-primary hover:underline"
                              >
                                Move →
                              </button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                  
                  <button className="w-full py-3 border-2 border-dashed border-border rounded-xl flex items-center justify-center gap-2 text-muted-foreground hover:border-primary/40 hover:text-primary transition-all text-sm font-medium">
                    <Plus className="h-4 w-4" /> Add Task
                  </button>
                </div>
              </div>
            ))}
            <div className="w-80 shrink-0">
               <button className="w-full py-4 bg-muted/20 border border-border rounded-xl flex items-center justify-center gap-2 text-muted-foreground hover:bg-muted/40 transition-all text-sm font-bold">
                <Plus className="h-4 w-4" /> Add Column
              </button>
            </div>
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </main>
    </div>
  );
}