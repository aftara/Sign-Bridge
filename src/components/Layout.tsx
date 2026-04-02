import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, AlertTriangle, Users, MapPin, Settings, Mic } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Translate' },
    { path: '/emergency', icon: AlertTriangle, label: 'SOS', danger: true },
    { path: '/contacts', icon: Users, label: 'Contacts' },
    { path: '/location', icon: MapPin, label: 'Location' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-md h-[100dvh] sm:h-[850px] bg-background text-foreground flex flex-col relative sm:rounded-[2.5rem] sm:border-8 border-gray-900 overflow-hidden shadow-2xl">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b bg-card z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <h1 className="text-xl font-bold text-primary">SignBridge+</h1>
          </div>
          <button className="p-2 rounded-full hover:bg-muted" aria-label="Voice Assistant">
            <Mic className="w-6 h-6 text-primary" />
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 overflow-y-auto p-4 pb-24"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 left-0 right-0 border-t bg-card pb-safe z-10">
          <div className="flex justify-around items-center p-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex flex-col items-center p-2 rounded-lg min-w-[64px] transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
                    item.danger && "text-destructive hover:text-destructive"
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-full mb-1 transition-colors",
                    isActive && !item.danger && "bg-primary/10",
                    item.danger && "bg-destructive text-destructive-foreground"
                  )}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
