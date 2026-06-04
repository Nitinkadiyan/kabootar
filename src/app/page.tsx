
'use client';

import { ProtectedRoute } from '@/components/auth/protected-route';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { TeamPulse } from '@/components/dashboard/TeamPulse';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, Calendar, User, CheckCircle2, Clock, MoreVertical, TrendingUp, Users, MessageSquare, ArrowRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import projects from '@/data/data-projects.json';
import tasks from '@/data/tasks.json';
import users from '@/data/users.json';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';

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
  const router = useRouter();
  const { user } = useAuth();
  const activeProjects = projects.filter(p => p.status === 'Active');
  const onlineUsers = users.filter(u => u.status === 'Online');

  return (
    <ProtectedRoute>
      <div className="flex bg-background min-h-screen">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto">
          <TopBar title={`Good morning, ${user?.fullName.split(' ')[0]}!`} />

          <div className="p-8 max-w-7xl mx-auto space-y-8">
            
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card 
                className="border-none shadow-sm hover:shadow-md transition-all cursor-pointer group" 
                onClick={() => router.push('/tasks')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100">+12%</Badge>
                  </div>
                  <h3 className="text-2xl font-bold">24</h3>
                  <p className="text-sm text-muted-foreground">Tasks Completed</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer">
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

              <Card className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer">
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

              <Card 
                className="border-none shadow-sm hover:shadow-md transition-all cursor-pointer group" 
                onClick={() => router.push('/team')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-chart-5/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Users className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-medium text-emerald-600">Peak hour</span>
                  </div>
                  <h3 className="text-2xl font-bold">{onlineUsers.length}</h3>
                  <p className="text-sm text-muted-foreground">Members Online</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
                    <button 
                      onClick={() => router.push('/projects')}
                      className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
                    >
                      View All Projects <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeProjects.map(project => (
                      <Card 
                        key={project.id} 
                        onClick={() => router.push('/projects')}
                        className="border-none shadow-sm group hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer"
                      >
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

              <div className="space-y-8">
                <TeamPulse />

                {/* Upcoming Meetings */}
                <Card className="border-none shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-headline">Upcoming</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div 
                      onClick={() => router.push('/meetings')}
                      className="flex gap-4 items-start p-3 bg-accent/30 rounded-lg border border-transparent hover:border-border transition-colors cursor-pointer"
                    >
                      <div className="bg-primary text-primary-foreground p-2 rounded-lg flex flex-col items-center min-w-[50px]">
                        <span className="text-xs uppercase font-bold">Oct</span>
                        <span className="text-lg font-bold leading-none">24</span>
                      </div>
                      <div className="flex-1">
                        <h5 className="text-sm font-bold">Product Strategy</h5>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                          <Calendar className="h-3 w-3" /> 10:30 AM - Room 4B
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
                        <button 
                          onClick={() => router.push('/chat')}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <MessageSquare className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    <button 
                      onClick={() => router.push('/team')}
                      className="w-full text-xs font-bold text-primary py-2 hover:bg-primary/5 rounded-lg transition-colors"
                    >
                      View Entire Team
                    </button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
