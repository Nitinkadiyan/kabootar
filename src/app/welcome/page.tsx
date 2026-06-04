
'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Hexagon, CheckCircle2, Users, Layers, Zap, ArrowRight, Shield } from 'lucide-react';

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      {/* Nav */}
      <nav className="h-20 border-b bg-background/80 backdrop-blur-md sticky top-0 z-50 px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-xl">
            <Hexagon className="text-primary-foreground h-6 w-6" />
          </div>
          <span className="font-headline text-2xl font-bold tracking-tight text-primary">TeamFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          <a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost">Log in</Button>
          </Link>
          <Link href="/signup">
            <Button>Get Started Free</Button>
          </Link>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="py-24 px-8 text-center max-w-5xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold animate-fade-in">
            <Zap className="h-4 w-4" />
            <span>Next Generation Collaboration</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-headline font-black tracking-tight leading-[1.1]">
            Manage projects, chat with your team, <span className="text-primary">all in one place.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            TeamFlow combines powerful task management, real-time messaging, and AI insights into a single, intuitive platform for modern teams.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/signup">
              <Button size="lg" className="h-14 px-10 text-lg gap-2 shadow-xl shadow-primary/20">
                Start for Free <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-14 px-10 text-lg">
              Book a Demo
            </Button>
          </div>
          
          <div className="pt-16">
            <img 
              src="https://picsum.photos/seed/teamflow-dashboard/1200/800" 
              alt="TeamFlow Dashboard" 
              className="rounded-2xl border shadow-2xl mx-auto"
              data-ai-hint="saas dashboard"
            />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl font-headline font-bold">Everything you need to ship.</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Stop jumping between tools. TeamFlow brings your entire workflow into a single window.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Layers, title: "Project Kanban", desc: "Drag and drop tasks, track progress with real-time updates and detailed metrics." },
                { icon: Users, title: "Team Chat", desc: "Real-time messaging with channels, direct messages, and rich media support." },
                { icon: Zap, title: "AI Team Pulse", desc: "Get AI-generated summaries of your team's progress and potential roadblocks." },
                { icon: Shield, title: "Enterprise Security", desc: "SSO, advanced permissions, and data encryption to keep your team safe." },
                { icon: CheckCircle2, title: "Goal Tracking", desc: "Set quarterly goals and track key results across all your departments." },
                { icon: ArrowRight, title: "Smart Automations", desc: "Automate repetitive tasks and focus on what matters most to your team." }
              ].map((f, i) => (
                <div key={i} className="bg-card p-8 rounded-2xl border hover:shadow-lg transition-all group">
                  <div className="bg-primary/10 p-3 rounded-xl w-fit mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-8 text-center bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <Hexagon className="h-96 w-96 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div className="max-w-3xl mx-auto space-y-8 relative z-10">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">Ready to transform your team workflow?</h2>
            <p className="text-xl opacity-90">Join over 10,000 teams building the future with TeamFlow.</p>
            <Link href="/signup">
              <Button variant="secondary" size="lg" className="h-14 px-10 text-lg">
                Join Now for Free
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-12 px-8 border-t">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <Hexagon className="h-5 w-5" />
            <span className="font-headline font-bold">TeamFlow</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 TeamFlow Technologies. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-muted-foreground font-medium">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
