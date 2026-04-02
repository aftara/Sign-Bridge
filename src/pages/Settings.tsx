import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { getSettings, updateSettings } from '@/src/lib/db';
import { Moon, Sun, Volume2, WifiOff, Activity, Trash2, Shield } from 'lucide-react';

export function Settings() {
  const [settings, setSettings] = useState({
    darkMode: false,
    voiceSpeed: 1,
    offlineMode: false,
    emergencyShake: true,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const data = await getSettings();
    setSettings(data);
    if (data.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleToggle = async (key: keyof typeof settings) => {
    const newValue = !settings[key];
    const newSettings = { ...settings, [key]: newValue };
    setSettings(newSettings);
    await updateSettings({ [key]: newValue });
    
    if (key === 'darkMode') {
      if (newValue) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  };

  const handleVoiceSpeedChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const speed = parseFloat(e.target.value);
    setSettings({ ...settings, voiceSpeed: speed });
    await updateSettings({ voiceSpeed: speed });
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold mb-2">Settings & Privacy</h2>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Accessibility
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {settings.darkMode ? <Moon className="w-5 h-5 text-muted-foreground" /> : <Sun className="w-5 h-5 text-muted-foreground" />}
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-muted-foreground">High contrast theme</p>
              </div>
            </div>
            <button 
              className={`w-12 h-6 rounded-full transition-colors relative ${settings.darkMode ? 'bg-primary' : 'bg-muted'}`}
              onClick={() => handleToggle('darkMode')}
            >
              <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${settings.darkMode ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Voice Speed</p>
                <p className="text-sm text-muted-foreground">{settings.voiceSpeed}x</p>
              </div>
            </div>
            <input 
              type="range" 
              min="0.5" max="2" step="0.25" 
              value={settings.voiceSpeed}
              onChange={handleVoiceSpeedChange}
              className="w-full accent-primary"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            System & Safety
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Shake for SOS</p>
                <p className="text-sm text-muted-foreground">Trigger emergency on device shake</p>
              </div>
            </div>
            <button 
              className={`w-12 h-6 rounded-full transition-colors relative ${settings.emergencyShake ? 'bg-primary' : 'bg-muted'}`}
              onClick={() => handleToggle('emergencyShake')}
            >
              <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${settings.emergencyShake ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <WifiOff className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Offline Mode</p>
                <p className="text-sm text-muted-foreground">Force local processing only</p>
              </div>
            </div>
            <button 
              className={`w-12 h-6 rounded-full transition-colors relative ${settings.offlineMode ? 'bg-primary' : 'bg-muted'}`}
              onClick={() => handleToggle('offlineMode')}
            >
              <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${settings.offlineMode ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-destructive/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg text-destructive">Data & Privacy</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            All your sensitive data is stored locally on this device. You can clear it at any time.
          </p>
          <Button variant="destructive" className="w-full">
            <Trash2 className="w-4 h-4 mr-2" />
            Delete All Local Data
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
