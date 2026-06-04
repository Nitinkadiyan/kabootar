
'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { Card, CardContent } from '@/components/ui/card';
import { 
  MessageSquare, 
  Mail, 
  Phone, 
  MoreVertical, 
  Filter, 
  Plus,
  MapPin,
  Calendar,
  Search,
  X,
  Github,
  Twitter,
  Linkedin
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import initialUsers from '@/data/users.json';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

export default function TeamPage() {
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [deptFilter, setDeptFilter] = useState('All');

  const filteredUsers = initialUsers.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.role.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === 'All' || u.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  const departments = ['All', ...new Set(initialUsers.map(u => u.department))];

  return (
    <ProtectedRoute>
      <div className="flex bg-background h-screen overflow-hidden">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <TopBar title="Team Directory" />
          
          <div className="p-8 space-y-8 overflow-y-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  className="pl-10 h-11" 
                  placeholder="Search members..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {departments.map(d => (
                  <Button 
                    key={d} 
                    variant={deptFilter === d ? "default" : "outline"} 
                    size="sm"
                    onClick={() => setDeptFilter(d)}
                    className="rounded-full"
                  >
                    {d}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredUsers.map(user => (
                <Card 
                  key={user.id} 
                  onClick={() => setSelectedUser(user)}
                  className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden cursor-pointer"
                >
                  <div className="h-24 bg-gradient-to-br from-primary/80 to-secondary relative">
                    <div className="absolute -bottom-10 left-6">
                      <img src={user.avatar} className="h-20 w-20 rounded-2xl border-4 border-card shadow-lg" alt="" />
                    </div>
                  </div>
                  <CardContent className="pt-12 pb-6 px-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-headline font-bold text-lg">{user.name}</h3>
                        <p className="text-sm text-primary font-medium">{user.role}</p>
                      </div>
                      <Badge className={cn(
                        "text-[8px] uppercase font-bold",
                        user.status === 'Online' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-muted text-muted-foreground'
                      )} variant="outline">
                        {user.status}
                      </Badge>
                    </div>
                    <div className="space-y-3 mb-6">
                      <p className="text-xs text-muted-foreground flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> {user.name.toLowerCase().replace(' ', '.')}@teamflow.com</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> San Francisco, CA</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="gap-2 text-[10px]">
                        <MessageSquare className="h-3 w-3" /> Message
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2 text-[10px]">
                        <Phone className="h-3 w-3" /> Call
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>

        {/* Member Drawer */}
        <Sheet open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
          <SheetContent className="sm:max-w-md p-0 overflow-hidden border-none">
            {selectedUser && (
              <div className="h-full flex flex-col">
                <div className="h-48 bg-primary relative">
                  <div className="absolute -bottom-12 left-8">
                    <img src={selectedUser.avatar} className="h-32 w-32 rounded-3xl border-8 border-card shadow-2xl" alt="" />
                  </div>
                </div>
                <div className="flex-1 p-8 pt-16 space-y-8 overflow-y-auto">
                  <div className="space-y-2">
                    <h2 className="text-3xl font-headline font-bold">{selectedUser.name}</h2>
                    <p className="text-primary font-medium text-lg">{selectedUser.role} • {selectedUser.department}</p>
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="icon" className="rounded-full"><Github className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="rounded-full"><Twitter className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="rounded-full"><Linkedin className="h-4 w-4" /></Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">About</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">Experienced product leader with a passion for building intuitive user experiences and high-performing engineering teams.</p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Product Strategy', 'UI/UX Design', 'React', 'Team Leadership', 'Agile'].map(s => (
                        <Badge key={s} variant="secondary" className="px-3 py-1">{s}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Recent Activity</h3>
                    <div className="space-y-4">
                      {[1, 2].map(i => (
                        <div key={i} className="flex gap-3 text-sm">
                          <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                          <div>
                            <p className="font-medium">Completed task "Design System Update"</p>
                            <p className="text-[10px] text-muted-foreground">2 hours ago</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6 border-t bg-muted/20">
                  <Button className="w-full h-12 gap-2 text-lg shadow-xl shadow-primary/20">
                    <MessageSquare className="h-5 w-5" /> Start Conversation
                  </Button>
                </div>
              </div>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </ProtectedRoute>
  );
}
