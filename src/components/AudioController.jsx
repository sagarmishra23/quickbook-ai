import { useEffect } from 'react';
import { useStore } from '../store/useStore';

let ctx = null;
let humOsc = null;
let humGain = null;

function getAudioContext() {
  if (!ctx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    ctx = new AudioContext();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export const playHoverSound = () => {
    try {
      const audioCtx = getAudioContext();
      if (audioCtx.state !== 'running') return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1000, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.05);
    } catch(e){}
};

export const playEngageSound = () => {
    try {
      const audioCtx = getAudioContext();
      if (audioCtx.state !== 'running') return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(60, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.8);
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.8);
    } catch(e){}
};

export function AudioController() {
  const focusedObject = useStore(s => s.focusedObject);

  useEffect(() => {
    const initAmbient = () => {
      try {
        const audioCtx = getAudioContext();
        if (!humOsc) {
          humOsc = audioCtx.createOscillator();
          humGain = audioCtx.createGain();
          humOsc.type = 'sine';
          // Deep subtle bass ambient hum 
          humOsc.frequency.setValueAtTime(45, audioCtx.currentTime); 
          humGain.gain.setValueAtTime(0.02, audioCtx.currentTime);
          humOsc.connect(humGain);
          humGain.connect(audioCtx.destination);
          humOsc.start();
        }
      } catch(e) {}
    };

    const handleInteract = () => {
        initAmbient();
        window.removeEventListener('pointerdown', handleInteract);
    };
    window.addEventListener('pointerdown', handleInteract);
    return () => window.removeEventListener('pointerdown', handleInteract);
  }, []);

  useEffect(() => {
    if (!humGain) return;
    try {
        const audioCtx = getAudioContext();
        // Swell ambient slightly when focused
        humGain.gain.setTargetAtTime(focusedObject ? 0.08 : 0.02, audioCtx.currentTime, 0.5);
    } catch(e) {}
  }, [focusedObject]);

  return null;
}
