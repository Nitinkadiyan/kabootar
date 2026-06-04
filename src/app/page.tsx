"use client"

import { Sidebar } from '@/components/layout/Sidebar';
import { GlobalSearch } from '@/components/ai/GlobalSearch';
import { TeamPulse } from '@/components/dashboard/TeamPulse';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, Calendar, User, CheckCircle2, Clock, MoreVertical, TrendingUp, Users, MessageSquare } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import projects from '@/data/data-projects.json';
import tasks from '@/data/tasks.json';
import users from '@/data/users.json';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { cn } from '@/lib/utils';

const chartData = [
  { name: 'Mon', tasks: 12 },
  { name: 'Tue', tasks: 19 },
  { name: 'Wed', tasks: 15 },
  { name: 'Thu', tasks: 22 },
  { name: 'Fri', tasks: 30 },
  { name: 'Sat', tasks: 10 },
  { name: 'Sun', tasks: 8 },
];

export default function Dashboard() {
  const activeProjects = projects.filter(p => p.status === 'Active');
  const openTasks = tasks.filter(t => t.status !== 'Completed');
  const onlineUsers = users.filter(u => u.status === 'Online');

  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto">
        {/* Topbar */}
        <header className="h-16 border-b bg-card/50 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-headline font-bold">Good morning, Sarah!</h1>
            <Badge variant="outline" className="font-medium bg-background">Oct 24, 2024</Badge>
          </div>
          
          <div className="flex items-center gap-4">
            <GlobalSearch />
            <button className="relative p-2 text-muted-foreground hover:bg-accent rounded-full transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-destructive rounded-full border-2 border-background"></span>
            </button>
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold border-2 border-background shadow-sm cursor-pointer">
              SJ
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100">+12%</Badge>
                </div>
                <h3 className="text-2xl font-bold">24</h3>
                <p className="text-sm text-muted-foreground">Tasks Completed</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Clock className="h-5 w-5 text-secondary" />
                  </div>
                  <Badge variant="outline" className="text-muted-foreground border-border">-2%</Badge>
                </div>
                <h3 className="text-2xl font-bold">12.5h</h3>
                <p className="text-sm text-muted-foreground">Time Tracked</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-chart-4/10 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-chart-4" />
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100">+5%</Badge>
                </div>
                <h3 className="text-2xl font-bold">88%</h3>
                <p className="text-sm text-muted-foreground">Productivity Score</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-chart-5/10 rounded-lg">
                    <Users className="h-5 w-5 text-chart-5" />
                  </div>
                  <span className="text-xs font-medium text-emerald-600">Peak hour</span>
                </div>
                <h3 className="text-2xl font-bold">{onlineUsers.length}</h3>
                <p className="text-sm text-muted-foreground">Members Online</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Area (2/3) */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Productivity Chart */}
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-headline">Task Activity</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'hsl(var(--muted-foreground))'}} dy={10} />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                        itemStyle={{color: 'hsl(var(--primary))'}}
                      />
                      <Area type="monotone" dataKey="tasks" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorTasks)" strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Projects List */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-headline font-bold">Active Projects</h2>
                  <button className="text-sm font-medium text-primary hover:underline">View All</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeProjects.map(project => (
                    <Card key={project.id} className="border-none shadow-sm group hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer">
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold" style={{ backgroundColor: project.color }}>
                            {project.name[0]}
                          </div>
                          <button className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreVertical className="h-5 w-5" />
                          </button>
                        </div>
                        <h4 className="font-bold mb-1">{project.name}</h4>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-4 h-8">{project.description}</p>
                        <div className="space-y-2">
                          <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                            <span>Progress</span>
                            <span>{project.progress}%</span>
                          </div>
                          <Progress value={project.progress} className="h-1.5" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Area (1/3) */}
            <div className="space-y-8">
              {/* AI Team Pulse */}
              <TeamPulse />

              {/* Upcoming Meetings */}
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-headline">Upcoming</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-4 items-start p-3 bg-accent/30 rounded-lg border border-transparent hover:border-border transition-colors cursor-pointer">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg flex flex-col items-center min-w-[50px]">
                      <span className="text-xs uppercase font-bold">Oct</span>
                      <span className="text-lg font-bold leading-none">24</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-sm font-bold">Product Strategy</h5>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <Calendar className="h-3 w-3" /> 10:30 AM - Room 4B
                      </p>
                      <div className="flex -space-x-2 mt-3">
                        {users.slice(0, 3).map(u => (
                          <img key={u.id} src={u.avatar} className="h-6 w-6 rounded-full border-2 border-background shadow-sm" alt={u.name} />
                        ))}
                        <div className="h-6 w-6 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[8px] font-bold">
                          +2
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start p-3 hover:bg-accent/30 rounded-lg border border-transparent hover:border-border transition-colors cursor-pointer">
                    <div className="bg-muted text-muted-foreground p-2 rounded-lg flex flex-col items-center min-w-[50px]">
                      <span className="text-xs uppercase font-bold">Oct</span>
                      <span className="text-lg font-bold none">25</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-sm font-bold">Weekly Standup</h5>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <Calendar className="h-3 w-3" /> 09:00 AM - Discord
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Team Members */}
              <Card className="border-none shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg font-headline">Team</CardTitle>
                  <Badge variant="secondary" className="text-[10px] font-bold">{onlineUsers.length} Online</Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  {users.slice(0, 5).map(u => (
                    <div key={u.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img src={u.avatar} className="h-8 w-8 rounded-full border border-border" alt={u.name} />
                          <span className={cn(
                            "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background",
                            u.status === 'Online' ? 'bg-emerald-500' : u.status === 'Away' ? 'bg-amber-500' : 'bg-slate-400'
                          )}></span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold leading-none">{u.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">{u.role}</p>
                        </div>
                      </div>
                      <button className="text-muted-foreground hover:text-primary transition-colors">
                        <MessageSquare className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  <button className="w-full text-xs font-bold text-primary py-2 hover:bg-primary/5 rounded-lg transition-colors">
                    View Entire Team
                  </button>
                </CardContent>
              </Card>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
