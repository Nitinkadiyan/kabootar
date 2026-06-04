
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Hexagon, Check, ArrowRight, ArrowLeft, Building2, User, Heart } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { cn } from '@/lib/utils';

const STEPS = 3;

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [workspaceName, setWorkspaceName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(1);
  const [interests, setInterests] = useState<string[]>([]);
  const { user, updateUser } = useAuth();
  const router = useRouter();

  const toggleInterest = (interest: string) => {
    setInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleNext = () => {
    if (step < STEPS) {
      setStep(step + 1);
    } else {
      updateUser({ workspace: workspaceName, interests, avatar: `https://picsum.photos/seed/user${selectedAvatar}/200/200` });
      router.push('/');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-xl space-y-8">
        {/* Progress */}
        <div className="flex items-center gap-4 mb-12">
          <div className="bg-primary p-2 rounded-xl">
            <Hexagon className="text-primary-foreground h-6 w-6" />
          </div>
          <div className="flex-1 flex gap-2">
            {[1, 2, 3].map(s => (
              <div 
                key={s} 
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-all",
                  s <= step ? "bg-primary" : "bg-muted"
                )} 
              />
            ))}
          </div>
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Step {step} of {STEPS}</span>
        </div>

        {/* Step 1: Workspace */}
        {step === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Building2 className="h-6 w-6" />
              </div>
              <h1 className="text-4xl font-headline font-bold">Name your workspace</h1>
              <p className="text-muted-foreground">This is how your team will see your collaboration hub.</p>
            </div>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="workspace">Workspace Name</Label>
                <Input 
                  id="workspace" 
                  placeholder="e.g. Design Team, Startup X, Acme Corp" 
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  className="h-12 text-lg"
                  autoFocus
                />
              </div>
              <p className="text-xs text-muted-foreground">You can create more workspaces later in settings.</p>
            </div>
          </div>
        )}

        {/* Step 2: Avatar */}
        {step === 2 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                <User className="h-6 w-6" />
              </div>
              <h1 className="text-4xl font-headline font-bold">Pick an avatar</h1>
              <p className="text-muted-foreground">Select a profile picture that represents you in TeamFlow.</p>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 pt-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(id => (
                <button
                  key={id}
                  onClick={() => setSelectedAvatar(id)}
                  className={cn(
                    "relative h-16 w-16 rounded-2xl overflow-hidden border-4 transition-all hover:scale-105",
                    selectedAvatar === id ? "border-primary shadow-xl" : "border-transparent opacity-60 grayscale hover:opacity-100 hover:grayscale-0"
                  )}
                >
                  <img src={`https://picsum.photos/seed/user${id}/100/100`} alt="Avatar" className="h-full w-full object-cover" />
                  {selectedAvatar === id && (
                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                      <Check className="text-white h-8 w-8 drop-shadow-md" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Interests */}
        {step === 3 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Heart className="h-6 w-6" />
              </div>
              <h1 className="text-4xl font-headline font-bold">What are you working on?</h1>
              <p className="text-muted-foreground">We'll personalize your experience based on your team's focus.</p>
            </div>
            <div className="flex flex-wrap gap-3 pt-4">
              {['Development', 'Design', 'Marketing', 'Product', 'Business', 'Sales', 'Customer Success', 'Legal', 'HR', 'Finance'].map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={cn(
                    "px-6 py-3 rounded-full border-2 font-medium transition-all",
                    interests.includes(interest) 
                      ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/20" 
                      : "bg-background border-border text-muted-foreground hover:border-primary/40 hover:text-primary"
                  )}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-12 border-t">
          <Button 
            variant="ghost" 
            onClick={handleBack} 
            disabled={step === 1}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          <Button 
            onClick={handleNext}
            disabled={step === 1 && !workspaceName}
            className="h-12 px-8 gap-2"
          >
            {step === STEPS ? "Complete Setup" : "Next Step"} <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
