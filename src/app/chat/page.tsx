"use client"

import { Sidebar } from '@/components/layout/Sidebar';
import { GlobalSearch } from '@/components/ai/GlobalSearch';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Hash, 
  Search, 
  Send, 
  Plus, 
  AtSign, 
  Smile, 
  Paperclip, 
  Info, 
  Phone, 
  Video, 
  Star,
  ChevronDown
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import users from '@/data/users.json';
import messagesData from '@/data/messages.json';
import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const channels = ['general', 'development', 'design', 'marketing', 'product-roadmap'];

export default function ChatPage() {
  const [activeChannel, setActiveChannel] = useState('general');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(messagesData);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMessage = {
      id: `m${Date.now()}`,
      senderId: 'u1', // Sarah Jenkins
      channelId: activeChannel,
      content: message,
      timestamp: new Date().toISOString()
    };

    setMessages([...messages, newMessage]);
    setMessage('');
    
    // TODO: SignalR Integration for real-time broadcasting
  };

  const channelMessages = messages.filter(m => m.channelId === activeChannel);

  return (
    <div className="flex bg-background h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col bg-card">
        {/* Chat Topbar */}
        <header className="h-16 border-b flex items-center justify-between px-6 bg-card">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Hash className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-lg font-headline font-bold">{activeChannel}</h2>
              <Star className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-amber-400 transition-colors" />
            </div>
            <div className="h-4 w-px bg-border"></div>
            <div className="flex -space-x-1">
              {users.slice(0, 3).map(u => (
                <img key={u.id} src={u.avatar} className="h-6 w-6 rounded-full border-2 border-card" alt={u.name} />
              ))}
              <div className="h-6 w-6 rounded-full bg-muted border-2 border-card flex items-center justify-center text-[8px] font-bold">
                +12
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <GlobalSearch />
            <div className="flex items-center border rounded-lg bg-background p-1">
              <button className="p-1.5 hover:bg-accent rounded transition-colors"><Phone className="h-4 w-4" /></button>
              <button className="p-1.5 hover:bg-accent rounded transition-colors"><Video className="h-4 w-4" /></button>
              <button className="p-1.5 hover:bg-accent rounded transition-colors"><Info className="h-4 w-4" /></button>
            </div>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Chat Sidebar (Sub) */}
          <aside className="w-64 border-r bg-muted/20 flex flex-col">
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-6">
                <div>
                  <button className="flex items-center justify-between w-full text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 px-2">
                    <span>Channels</span>
                    <Plus className="h-3 w-3" />
                  </button>
                  <div className="space-y-0.5">
                    {channels.map(ch => (
                      <button
                        key={ch}
                        onClick={() => setActiveChannel(ch)}
                        className={cn(
                          "flex items-center gap-2 w-full px-2 py-1.5 rounded-md text-sm transition-all",
                          activeChannel === ch 
                            ? "bg-primary text-primary-foreground font-bold" 
                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                        )}
                      >
                        <Hash className={cn("h-4 w-4", activeChannel === ch ? "text-primary-foreground" : "text-muted-foreground")} />
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <button className="flex items-center justify-between w-full text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 px-2">
                    <span>Direct Messages</span>
                    <Plus className="h-3 w-3" />
                  </button>
                  <div className="space-y-0.5">
                    {users.map(u => (
                      <button
                        key={u.id}
                        className="flex items-center gap-2 w-full px-2 py-1.5 rounded-md text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-all group"
                      >
                        <div className="relative">
                          <img src={u.avatar} className="h-5 w-5 rounded-full" alt={u.name} />
                          <span className={cn(
                            "absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-card",
                            u.status === 'Online' ? 'bg-emerald-500' : u.status === 'Away' ? 'bg-amber-500' : 'bg-slate-400'
                          )}></span>
                        </div>
                        <span className="flex-1 text-left">{u.name}</span>
                        {u.id === 'u3' && <Badge className="h-4 min-w-[16px] p-0 flex items-center justify-center text-[8px] bg-primary">2</Badge>}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </aside>

          {/* Messages Area */}
          <div className="flex-1 flex flex-col bg-background">
            <ScrollArea className="flex-1 p-6">
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex flex-col items-center justify-center py-12 text-center border-b mb-8 border-dashed">
                  <div className="h-20 w-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                    <Hash className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-headline font-bold">Welcome to #{activeChannel}!</h3>
                  <p className="text-muted-foreground text-sm max-w-sm">This is the beginning of the #{activeChannel} channel. Start collaboration here.</p>
                </div>

                {channelMessages.map((msg, idx) => {
                  const sender = users.find(u => u.id === msg.senderId);
                  const showHeader = idx === 0 || channelMessages[idx - 1].senderId !== msg.senderId;
                  
                  return (
                    <div key={msg.id} className={cn("group flex gap-3", showHeader ? "mt-4" : "mt-1")}>
                      <div className="w-10 shrink-0">
                        {showHeader ? (
                          <img src={sender?.avatar} className="h-10 w-10 rounded-lg shadow-sm" alt={sender?.name} />
                        ) : (
                          <span className="text-[10px] text-muted-foreground opacity-0 group-hover:opacity-100 text-center block pt-1">
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        )}
                      </div>
                      <div className="flex-1">
                        {showHeader && (
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-sm hover:underline cursor-pointer">{sender?.name}</span>
                            <span className="text-[10px] text-muted-foreground">
                              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        )}
                        <p className="text-sm text-foreground/90 leading-relaxed">{msg.content}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-6">
              <div className="max-w-4xl mx-auto">
                <form 
                  onSubmit={handleSendMessage}
                  className="bg-card border-2 border-border focus-within:border-primary/40 rounded-xl transition-all overflow-hidden shadow-sm"
                >
                  <div className="flex items-center px-4 py-1 border-b bg-muted/30">
                    <button type="button" className="p-1.5 hover:bg-accent rounded text-muted-foreground"><Plus className="h-4 w-4" /></button>
                    <div className="h-4 w-px bg-border mx-1"></div>
                    <button type="button" className="p-1.5 hover:bg-accent rounded text-muted-foreground font-bold">B</button>
                    <button type="button" className="p-1.5 hover:bg-accent rounded text-muted-foreground italic">I</button>
                    <button type="button" className="p-1.5 hover:bg-accent rounded text-muted-foreground"><AtSign className="h-4 w-4" /></button>
                    <button type="button" className="ml-auto p-1.5 hover:bg-accent rounded text-muted-foreground"><ChevronDown className="h-4 w-4" /></button>
                  </div>
                  <div className="flex items-end gap-2 px-4 py-3">
                    <Input 
                      className="border-none focus-visible:ring-0 p-0 text-sm placeholder:text-muted-foreground bg-transparent h-auto min-h-[24px]"
                      placeholder={`Message #${activeChannel}`}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                    <div className="flex items-center gap-1">
                      <button type="button" className="p-2 hover:bg-accent rounded-lg text-muted-foreground"><Smile className="h-5 w-5" /></button>
                      <button type="button" className="p-2 hover:bg-accent rounded-lg text-muted-foreground"><Paperclip className="h-5 w-5" /></button>
                      <button 
                        type="submit" 
                        disabled={!message.trim()}
                        className="p-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg shadow-md transition-all disabled:opacity-50 disabled:grayscale"
                      >
                        <Send className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </form>
                <div className="flex items-center justify-between mt-2 px-1">
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <span className="font-bold italic">Typing:</span> Marcus Chen is typing...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}