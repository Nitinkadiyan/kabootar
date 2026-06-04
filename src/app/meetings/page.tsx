
'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Video, Mic, Camera, Monitor, PhoneOff, MessageSquare, Users, Settings, MoreVertical, Plus, Calendar } from 'lucide-react';
import meetings from '@/data/meetings.json';
import users from '@/data/users.json';
import { cn } from '@/lib/utils';

export default function MeetingsPage() {
  const [activeMeeting, setActiveMeeting] = useState<any>(null);

  if (activeMeeting) {
    return (
      <ProtectedRoute>
        <div className="h-screen bg-[#0F1115] text-white flex flex-col">
          {/* Topbar */}
          <div className="h-16 px-8 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-4">
              <Badge className="bg-destructive text-[10px] animate-pulse">REC</Badge>
              <h2 className="font-bold">{activeMeeting.name}</h2>
              <span className="text-xs text-white/50">42:12</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="hover:bg-white/10"><Users className="h-4 w-4 mr-2" /> 12</Button>
              <Button variant="ghost" size="sm" className="hover:bg-white/10"><MessageSquare className="h-4 w-4 mr-2" /> 3</Button>
            </div>
          </div>

          {/* Main Grid */}
          <div className="flex-1 p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 relative rounded-3xl overflow-hidden bg-white/5 group border border-white/10">
              <img src="https://picsum.photos/seed/presenter/1200/800" className="h-full w-full object-cover opacity-80" alt="" />
              <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl">
                <Mic className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold">Marcus Chen (Presenting)</span>
              </div>
            </div>
            <div className="grid grid-rows-2 gap-6">
              {[1, 2].map(id => (
                <div key={id} className="relative rounded-3xl overflow-hidden bg-white/5 border border-white/10">
                  <img src={`https://picsum.photos/seed/user${id+5}/400/300`} className="h-full w-full object-cover opacity-60" alt="" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-lg">
                    <span className="text-xs font-medium">Elena Rodriguez</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="h-24 px-8 flex items-center justify-center gap-4 border-t border-white/10">
            <div className="flex items-center gap-3">
              <Button className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20"><Mic className="h-5 w-5" /></Button>
              <Button className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20"><Camera className="h-5 w-5" /></Button>
              <Button className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20"><Monitor className="h-5 w-5" /></Button>
              <Button className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20"><Settings className="h-5 w-5" /></Button>
              <Button className="h-12 px-8 rounded-full bg-destructive hover:bg-destructive/90 gap-2" onClick={() => setActiveMeeting(null)}>
                <PhoneOff className="h-5 w-5" /> Leave Meeting
              </Button>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="flex bg-background h-screen">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <TopBar title="Meetings & Video" />
          
          <div className="p-8 space-y-8 overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-headline font-bold">Workspace Calls</h2>
                <p className="text-muted-foreground">Join scheduled meetings or start an instant huddle.</p>
              </div>
              <Button className="gap-2 h-12 shadow-lg shadow-primary/20">
                <Plus className="h-4 w-4" /> Schedule Meeting
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {meetings.map(meeting => (
                <Card key={meeting.id} className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden">
                  <div className="h-32 bg-gradient-to-br from-primary/10 to-secondary/10 p-6 flex items-start justify-between">
                    <div className="bg-primary p-2 rounded-xl text-white shadow-lg shadow-primary/20">
                      <Video className="h-6 w-6" />
                    </div>
                    <Badge className="bg-primary/10 text-primary border-none">Active</Badge>
                  </div>
                  <CardContent className="pt-4 pb-6 space-y-4">
                    <div>
                      <h3 className="font-bold text-lg">{meeting.name}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> Today, {meeting.time}
                      </p>
                    </div>
                    
                    <div className="flex -space-x-2 overflow-hidden">
                      {meeting.participants.map((pid: string) => {
                        const p = users.find(u => u.id === pid);
                        return <img key={pid} src={p?.avatar} className="h-7 w-7 rounded-full border-2 border-background" alt="" />;
                      })}
                      <div className="h-7 w-7 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[10px] font-bold">+3</div>
                    </div>

                    <Button className="w-full h-11" onClick={() => setActiveMeeting(meeting)}>
                      Join Huddle
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
