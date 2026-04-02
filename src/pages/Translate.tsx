import React, { useState, useRef, useCallback, useEffect } from 'react';
import Webcam from 'react-webcam';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent } from '@/src/components/ui/card';
import { Volume2, Mic, MicOff, RefreshCw, Camera, Hand } from 'lucide-react';
import { addHistory } from '@/src/lib/db';

export function Translate() {
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedText, setTranslatedText] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const [mockGesture, setMockGesture] = useState('');
  const [voiceCommandsActive, setVoiceCommandsActive] = useState(false);
  
  const webcamRef = useRef<Webcam>(null);
  const recognitionRef = useRef<any>(null);
  const isTranslatingRef = useRef(isTranslating);

  useEffect(() => {
    isTranslatingRef.current = isTranslating;
  }, [isTranslating]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTranslating && cameraActive) {
      const gestures = ['Hello', 'I need', 'assistance', 'please', 'help'];
      let i = 0;
      interval = setInterval(() => {
        setMockGesture(gestures[i % gestures.length]);
        i++;
      }, 2000);
    } else {
      setMockGesture('');
    }
    return () => clearInterval(interval);
  }, [isTranslating, cameraActive]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      const lastResultIndex = event.results.length - 1;
      const transcript = event.results[lastResultIndex][0].transcript.toLowerCase().trim();
      
      if (transcript.includes('start translating')) {
        if (!isTranslatingRef.current) {
          setIsTranslating(true);
          setTranslatedText('');
        }
      } else if (transcript.includes('stop translating')) {
        if (isTranslatingRef.current) {
          setIsTranslating(false);
          const finalSentence = 'Hello, I need assistance please.';
          setTranslatedText(finalSentence);
          addHistory(finalSentence);
        }
      }
    };

    recognition.onend = () => {
      if (voiceCommandsActive) {
        try {
          recognition.start();
        } catch (e) {
          console.error(e);
        }
      }
    };

    recognitionRef.current = recognition;

    if (voiceCommandsActive) {
      try {
        recognition.start();
      } catch (e) {
        console.error(e);
      }
    }

    return () => {
      recognition.stop();
    };
  }, [voiceCommandsActive]);

  const toggleTranslation = useCallback(() => {
    const newTranslatingState = !isTranslating;
    setIsTranslating(newTranslatingState);
    if (!newTranslatingState) {
      // Simulate final translation
      const finalSentence = 'Hello, I need assistance please.';
      setTranslatedText(finalSentence);
      addHistory(finalSentence);
    } else {
      setTranslatedText('');
    }
  }, [isTranslating]);

  const speakText = () => {
    if ('speechSynthesis' in window && translatedText) {
      const utterance = new SpeechSynthesisUtterance(translatedText);
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleVoiceCommands = () => {
    setVoiceCommandsActive(!voiceCommandsActive);
  };

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex-1 relative rounded-xl overflow-hidden bg-black flex items-center justify-center border-2 border-muted">
        {cameraActive ? (
          <Webcam
            ref={webcamRef}
            audio={false}
            className="absolute inset-0 w-full h-full object-cover"
            videoConstraints={{ facingMode: 'user' }}
          />
        ) : (
          <div className="flex flex-col items-center text-muted-foreground">
            <Camera className="w-12 h-12 mb-2 opacity-50" />
            <p>Camera is off</p>
          </div>
        )}
        
        <div className="absolute top-4 right-4 flex gap-2">
          <Button 
            variant="secondary" 
            size="icon" 
            className="rounded-full bg-black/50 text-white hover:bg-black/70 backdrop-blur-sm"
            onClick={() => setCameraActive(!cameraActive)}
          >
            <RefreshCw className="w-5 h-5" />
          </Button>
        </div>

        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {voiceCommandsActive && (
            <div className="bg-secondary/80 text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 backdrop-blur-sm w-fit">
              <Mic className="w-4 h-4 animate-pulse" />
              Listening for commands...
            </div>
          )}

          {isTranslating && cameraActive && (
            <div className="bg-primary/80 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 backdrop-blur-sm w-fit">
              <Hand className="w-4 h-4 animate-pulse" />
              Detecting... {mockGesture}
            </div>
          )}
        </div>

        {isTranslating && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-black/60 backdrop-blur-md p-4 rounded-lg border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-white text-xs font-medium">Live Translation</span>
              </div>
              <p className="text-white text-lg font-medium min-h-[1.75rem]">
                {translatedText || (mockGesture ? `...${mockGesture}` : "Waiting for gestures...")}
              </p>
            </div>
          </div>
        )}
        
        {!isTranslating && translatedText && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-primary/90 backdrop-blur-md p-4 rounded-lg border border-white/20 shadow-lg">
              <p className="text-white text-lg font-medium">{translatedText}</p>
            </div>
          </div>
        )}
      </div>

      <Card>
        <CardContent className="p-4 flex flex-col gap-4">
          <Button 
            className="w-full h-14 text-lg font-semibold shadow-md transition-all active:scale-95" 
            variant={isTranslating ? "destructive" : "default"}
            onClick={toggleTranslation}
          >
            {isTranslating ? "Stop Translating" : "Start Translating"}
          </Button>
          
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 h-12" onClick={speakText} disabled={!translatedText}>
              <Volume2 className="w-5 h-5 mr-2 text-primary" />
              Speak
            </Button>
            <Button 
              variant={voiceCommandsActive ? "default" : "outline"} 
              className="flex-1 h-12"
              onClick={toggleVoiceCommands}
            >
              {voiceCommandsActive ? (
                <Mic className="w-5 h-5 mr-2" />
              ) : (
                <MicOff className="w-5 h-5 mr-2 text-primary" />
              )}
              {voiceCommandsActive ? "Listening..." : "Voice Cmds"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
