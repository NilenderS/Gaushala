import { useCallback, useRef, useState, useEffect } from 'react';

interface TTSState {
  isPlaying: boolean;
  currentText: string;
}

export const useHindiTTS = () => {
  const [state, setState] = useState<TTSState>({ isPlaying: false, currentText: '' });
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
      // Preload voices
      window.speechSynthesis.getVoices();
    }
    
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const speak = useCallback((text: string) => {
    if (!synthRef.current) return;
    
    // Cancel any ongoing speech
    synthRef.current.cancel();
    
    setState({ isPlaying: true, currentText: text });
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'hi-IN';
    utterance.rate = 0.85;
    utterance.pitch = 1.05;
    utterance.volume = 1;
    
    // Get available voices and prioritize female Hindi voice
    const voices = synthRef.current.getVoices();
    const preferredVoices = [
      voices.find(v => v.name.includes('Google हिन्दी') && v.name.toLowerCase().includes('female')),
      voices.find(v => v.name.includes('Lekha')),
      voices.find(v => v.name.includes('Neerja')),
      voices.find(v => v.lang.includes('hi') && v.name.toLowerCase().includes('female')),
      voices.find(v => v.lang.includes('hi') && v.name.toLowerCase().includes('google')),
      voices.find(v => v.lang.includes('hi-IN')),
      voices.find(v => v.lang.includes('hi')),
    ].filter(Boolean);
    
    if (preferredVoices[0]) {
      utterance.voice = preferredVoices[0] as SpeechSynthesisVoice;
    }
    
    utterance.onend = () => setState({ isPlaying: false, currentText: '' });
    utterance.onerror = () => setState({ isPlaying: false, currentText: '' });
    
    synthRef.current.speak(utterance);
  }, []);

  const stop = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setState({ isPlaying: false, currentText: '' });
  }, []);

  return { ...state, speak, stop };
};

export default useHindiTTS;
