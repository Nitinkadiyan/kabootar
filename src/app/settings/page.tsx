
'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { User, Bell, Shield, Palette, Globe, CreditCard } from 'lucide-react';
import { useAuth } from '@/context/auth-context';

export default function SettingsPage() {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    username: user?.username || '',
    email: user?.email || '',
  });

  const handleSave = () => {
    updateUser(formData);
    alert('Settings saved successfully!');
  };

  return (
    <ProtectedRoute>
      <div className="flex bg-background h-screen">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <TopBar title="Settings" />
          
          <div className="p-8 space-y-8 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
              <Tabs defaultValue="account" className="space-y-8">
                <TabsList className="bg-muted/50 p-1 w-full justify-start overflow-x-auto h-auto rounded-xl border">
                  <TabsTrigger value="account" className="gap-2 px-6 py-2.5 rounded-lg data-[state=active]:shadow-sm">
                    <User className="h-4 w-4" /> Account
                  </TabsTrigger>
                  <TabsTrigger value="notifications" className="gap-2 px-6 py-2.5 rounded-lg data-[state=active]:shadow-sm">
                    <Bell className="h-4 w-4" /> Notifications
                  </TabsTrigger>
                  <TabsTrigger value="appearance" className="gap-2 px-6 py-2.5 rounded-lg data-[state=active]:shadow-sm">
                    <Palette className="h-4 w-4" /> Appearance
                  </TabsTrigger>
                  <TabsTrigger value="security" className="gap-2 px-6 py-2.5 rounded-lg data-[state=active]:shadow-sm">
                    <Shield className="h-4 w-4" /> Security
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="account">
                  <Card className="border-none shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-xl font-headline">Profile Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center gap-6 pb-6 border-b">
                        <img src={user?.avatar} className="h-24 w-24 rounded-3xl border shadow-lg" alt="" />
                        <div className="space-y-2">
                          <Button variant="outline" size="sm">Change Avatar</Button>
                          <p className="text-[10px] text-muted-foreground">JPG, GIF or PNG. Max size 2MB.</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label>Full Name</Label>
                          <Input value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                          <Label>Username</Label>
                          <Input value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label>Email address</Label>
                          <Input value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                        </div>
                      </div>
                      <div className="flex justify-end pt-4">
                        <Button onClick={handleSave} className="px-10 h-11">Save Changes</Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="notifications">
                  <Card className="border-none shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-xl font-headline">Notification Preferences</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      <div className="space-y-6">
                        {[
                          { title: "Email Notifications", desc: "Receive summary emails about your team's weekly progress." },
                          { title: "Desktop Push", desc: "Get real-time alerts when you're mentioned or assigned tasks." },
                          { title: "Direct Messages", desc: "Notifications for new direct messages in your chat." },
                          { title: "Meeting Reminders", desc: "Remind me 5 minutes before scheduled video calls." }
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <div className="space-y-1">
                              <h4 className="font-bold text-sm">{item.title}</h4>
                              <p className="text-xs text-muted-foreground">{item.desc}</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="appearance">
                  <Card className="border-none shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-xl font-headline">App Appearance</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      <div className="grid grid-cols-3 gap-4">
                        {['Light', 'Dark', 'System'].map(mode => (
                          <button key={mode} className={cn(
                            "p-4 rounded-xl border-2 flex flex-col items-center gap-3 transition-all",
                            mode === 'System' ? "border-primary bg-primary/5" : "hover:border-primary/40"
                          )}>
                            <div className={cn(
                              "h-12 w-full rounded-lg",
                              mode === 'Light' ? "bg-white border" : mode === 'Dark' ? "bg-slate-900" : "bg-gradient-to-r from-white to-slate-900"
                            )} />
                            <span className="text-xs font-bold">{mode}</span>
                          </button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
