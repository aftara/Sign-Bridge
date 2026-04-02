import React, { useState } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/card';
import { AlertTriangle, Phone, MessageSquare, MapPin } from 'lucide-react';

export function Emergency() {
  const [countdown, setCountdown] = useState<number | null>(null);

  const triggerSOS = () => {
    setCountdown(5);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          executeEmergencyActions();
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelSOS = () => {
    setCountdown(null);
  };

  const executeEmergencyActions = () => {
    // In a real app, this would trigger actual emergency APIs
    alert("Emergency actions triggered: Calling 112, sending SMS to contacts, sharing live location.");
  };

  return (
    <div className="flex flex-col h-full gap-6 items-center justify-center py-4">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-destructive">Emergency System</h2>
        <p className="text-muted-foreground">Tap the button below in case of emergency</p>
      </div>

      <div className="relative w-64 h-64 flex items-center justify-center my-8">
        {countdown !== null && (
          <div className="absolute inset-0 rounded-full border-8 border-destructive/30 animate-ping" />
        )}
        <div className="absolute inset-4 rounded-full bg-destructive/10 animate-pulse" />
        <button
          onClick={countdown !== null ? cancelSOS : triggerSOS}
          className={`relative z-10 w-48 h-48 rounded-full flex flex-col items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.4)] transition-all active:scale-95 ${
            countdown !== null 
              ? 'bg-background text-foreground border-8 border-destructive' 
              : 'bg-gradient-to-b from-red-500 to-destructive text-destructive-foreground hover:from-red-400 hover:to-red-600'
          }`}
        >
          {countdown !== null ? (
            <>
              <span className="text-6xl font-bold text-destructive">{countdown}</span>
              <span className="text-sm font-bold mt-2 uppercase tracking-widest text-muted-foreground">Tap to Cancel</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-16 h-16 mb-2" />
              <span className="text-3xl font-bold tracking-widest">SOS</span>
            </>
          )}
        </button>
      </div>

      <Card className="w-full mt-auto">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Emergency Actions</CardTitle>
          <CardDescription>What happens when triggered</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-destructive shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="font-medium">Call Emergency Services</p>
              <p className="text-sm text-muted-foreground">Dials 112 automatically</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-primary shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="font-medium">Notify Trusted Contacts</p>
              <p className="text-sm text-muted-foreground">Sends SMS with your status</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="font-medium">Share Live Location</p>
              <p className="text-sm text-muted-foreground">Starts real-time GPS tracking</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
