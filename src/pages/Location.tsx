import React, { useState, useEffect } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent } from '@/src/components/ui/card';
import { MapPin, Navigation, Share2, ShieldAlert } from 'lucide-react';

export function Location() {
  const [isSharing, setIsSharing] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (err) => {
          setError(err.message);
        }
      );
    } else {
      setError("Geolocation is not supported by this browser.");
    }
  }, []);

  const toggleSharing = () => {
    setIsSharing(!isSharing);
  };

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Live Location</h2>
      </div>

      <div className="flex-1 rounded-xl overflow-hidden bg-muted relative border flex items-center justify-center">
        {/* Mock Map View */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at center, #1E40AF 2px, transparent 2px)',
          backgroundSize: '20px 20px'
        }} />
        
        {location ? (
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
              <div className="w-4 h-4 bg-primary rounded-full" />
            </div>
            <div className="mt-4 bg-background/80 backdrop-blur-sm px-4 py-2 rounded-full border shadow-sm text-sm font-medium">
              Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
            </div>
          </div>
        ) : error ? (
          <div className="relative z-10 text-destructive text-center p-4">
            <ShieldAlert className="w-8 h-8 mx-auto mb-2" />
            <p>{error}</p>
          </div>
        ) : (
          <div className="relative z-10 text-muted-foreground">
            Locating...
          </div>
        )}
      </div>

      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Live Sharing</h3>
              <p className="text-sm text-muted-foreground">
                {isSharing ? "Currently sharing with 2 contacts" : "Not sharing location"}
              </p>
            </div>
            <div className={`w-3 h-3 rounded-full ${isSharing ? 'bg-green-500 animate-pulse' : 'bg-muted-foreground'}`} />
          </div>
          
          <div className="flex gap-2">
            <Button 
              className="flex-1" 
              variant={isSharing ? "destructive" : "default"}
              onClick={toggleSharing}
            >
              <Navigation className="w-4 h-4 mr-2" />
              {isSharing ? "Stop Sharing" : "Start Sharing"}
            </Button>
            <Button variant="outline" className="flex-1" disabled={!location}>
              <Share2 className="w-4 h-4 mr-2" />
              Share Link
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
