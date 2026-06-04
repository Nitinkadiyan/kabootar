"use client"

import { Sidebar } from '@/components/layout/Sidebar';
import { GlobalSearch } from '@/components/ai/GlobalSearch';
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
  Search
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import users from '@/data/users.json';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function TeamPage() {
  return (
    <div className="flex bg-background h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Topbar */}
        <header className="h-16 border-b flex items-center justify-between px-8 bg-card/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-headline font-bold">Team Members</h2>
            <Badge variant="secondary" className="font-bold">{users.length} Total</Badge>
          </div>
          
          <div className="flex items-center gap-3">
            <GlobalSearch />
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" /> Invite Member
            </Button>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input className="pl-9 bg-card" placeholder="Search by name, role, or department..." />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button variant="outline" className="gap-2 flex-1 sm:flex-none">
                <Filter className="h-4 w-4" /> Department
              </Button>
              <Button variant="outline" className="gap-2 flex-1 sm:flex-none">
                <MapPin className="h-4 w-4" /> Location
              </Button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {users.map(user => (
              <Card key={user.id} className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden">
                <div className="h-24 bg-gradient-to-br from-primary to-secondary relative">
                  <div className="absolute -bottom-10 left-6">
                    <div className="relative">
                      <img 
                        src={user.avatar} 
                        className="h-20 w-20 rounded-2xl border-4 border-card shadow-lg" 
                        alt={user.name} 
                      />
                      <span className={cn(
                        "absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-card",
                        user.status === 'Online' ? 'bg-emerald-500' : user.status === 'Away' ? 'bg-amber-500' : 'bg-slate-400'
                      )}></span>
                    </div>
                  </div>
                </div>
                <CardContent className="pt-12 pb-6 px-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-headline font-bold text-lg">{user.name}</h3>
                      <p className="text-sm text-primary font-medium">{user.role}</p>
                    </div>
                    <button className="text-muted-foreground hover:bg-accent p-1 rounded">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Badge variant="outline" className="font-medium">{user.department}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground flex items-center gap-2">
                      <Mail className="h-3 w-3" /> {user.name.toLowerCase().replace(' ', '.')}@teamflow.com
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-2">
                      <Calendar className="h-3 w-3" /> Joined Dec 2023
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="gap-2">
                      <MessageSquare className="h-3.5 w-3.5" /> Message
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Phone className="h-3.5 w-3.5" /> Call
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {/* Invite Empty Card */}
            <button className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-center group hover:border-primary/40 hover:bg-primary/5 transition-all">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <Plus className="h-8 w-8" />
              </div>
              <h4 className="font-bold mb-1">Invite New Member</h4>
              <p className="text-xs text-muted-foreground max-w-[150px]">Bring your colleagues to the workspace</p>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}