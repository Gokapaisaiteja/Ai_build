import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Volume2, Play, Pause, Square, Settings, Radio, Sparkles } from 'lucide-react';

interface VoiceOutputPlayerProps {
  textToSpeak: string;
  title?: string;
  subtitle?: string;
  autoPlayDefault?: boolean;
}

export const VoiceOutputPlayer: React.FC<VoiceOutputPlayerProps> = ({
  textToSpeak,
  title = "AI Voice Co-Pilot Pitch",
  subtitle = "Generated Voice Output for Sales Agent",
  autoPlayDefault = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>('');
  const [rate, setRate] = useState<number>(1);
  const [pitch, setPitch] = useState<number>(1);
  const [autoPlay, setAutoPlay] = useState<boolean>(autoPlayDefault);
  const [showSettings, setShowSettings] = useState(false);
  const [isSupported, setIsSupported] = useState(true);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const lastSpokenTextRef = useRef<string>('');

  // Initialize SpeechSynthesis voices
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSupported(false);
      return;
    }

    const updateVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      if (availableVoices.length > 0) {
        setVoices(availableVoices);
        setSelectedVoice((prev) => {
          if (prev) return prev;
          const preferred = availableVoices.find(
            (v) =>
              v.lang.includes('en-IN') ||
              v.lang.includes('en-US') ||
              v.lang.includes('en-GB') ||
              v.name.includes('Google') ||
              v.name.includes('Natural')
          );
          return preferred ? preferred.name : availableVoices[0].name;
        });
      }
    };

    updateVoices();

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  // Auto-play speech only when new textToSpeak arrives and autoPlay is enabled
  useEffect(() => {
    if (
      autoPlay &&
      textToSpeak &&
      textToSpeak.trim() &&
      textToSpeak !== lastSpokenTextRef.current
    ) {
      speakText();
    }
  }, [textToSpeak, autoPlay]);

  // Chrome long speech keep-alive fix (prevents Chrome timing out speech after 15s)
  useEffect(() => {
    if (!isPlaying || isPaused) return;
    const interval = setInterval(() => {
      if (
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        window.speechSynthesis.speaking
      ) {
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [isPlaying, isPaused]);

  const speakText = () => {
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      !textToSpeak ||
      !textToSpeak.trim()
    )
      return;

    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utteranceRef.current = utterance;
    // Anchor to global window to prevent Chrome V8 Garbage Collector from cancelling speech
    (window as any)._activeUtterance = utterance;

    const availableVoices = synth.getVoices();
    let voiceToUse: SpeechSynthesisVoice | undefined;
    if (selectedVoice) {
      voiceToUse = availableVoices.find((v) => v.name === selectedVoice);
    }
    if (!voiceToUse && availableVoices.length > 0) {
      voiceToUse =
        availableVoices.find(
          (v) =>
            v.lang.includes('en-US') ||
            v.lang.includes('en-IN') ||
            v.lang.includes('en-GB') ||
            v.name.includes('Google') ||
            v.name.includes('Natural')
        ) || availableVoices[0];
    }
    if (voiceToUse) {
      utterance.voice = voiceToUse;
    }

    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = 1;

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      utteranceRef.current = null;
      (window as any)._activeUtterance = null;
    };

    utterance.onerror = (e) => {
      console.error('Speech synthesis error:', e);
      setIsPlaying(false);
      setIsPaused(false);
      utteranceRef.current = null;
      (window as any)._activeUtterance = null;
    };

    lastSpokenTextRef.current = textToSpeak;
    synth.speak(utterance);
  };

  const pauseSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && isPlaying) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } else {
        window.speechSynthesis.pause();
        setIsPaused(true);
      }
    }
  };

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsPaused(false);
      utteranceRef.current = null;
      (window as any)._activeUtterance = null;
    }
  };

  if (!isSupported) {
    return (
      <div className="bg-[#070f1e] border border-slate-800 rounded-xl p-3 text-xs text-slate-400">
        ⚠️ Text-to-speech synthesis is disabled or unsupported in browser preview.
      </div>
    );
  }

  return (
    <div className="bg-[#070f1e] border border-slate-800 rounded-2xl p-4 shadow-inner relative overflow-hidden">
      {/* Background ambient glow when playing */}
      {isPlaying && !isPaused && (
        <div className="absolute inset-0 bg-emerald-500/10 pointer-events-none animate-pulse" />
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative z-10">
        {/* Title & Status indicator */}
        <div className="flex items-center gap-3">
          <div
            className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
              isPlaying && !isPaused
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/80 shadow-md shadow-emerald-500/20 animate-pulse'
                : 'bg-blue-950/80 text-blue-400 border border-blue-800/60'
            }`}
          >
            <Volume2 className="w-5 h-5" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-bold text-white tracking-wide flex items-center gap-2">
                <span>{title}</span>
                {isPlaying && !isPaused && (
                  <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-[10px] font-mono animate-pulse">
                    <Radio className="w-3 h-3 text-emerald-400 animate-spin" />
                    Speaking Voice...
                  </span>
                )}
                {isPaused && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-800 text-[10px]">
                    Paused
                  </span>
                )}
              </h4>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">{subtitle}</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {/* Animated sound wave bars when playing */}
          {isPlaying && !isPaused && (
            <div className="hidden sm:flex items-center gap-1 h-6 px-3 bg-[#0d182a] rounded-xl border border-emerald-800/60">
              <span className="w-1 bg-blue-400 rounded-full animate-[bounce_0.6s_infinite_100ms] h-3" />
              <span className="w-1 bg-emerald-400 rounded-full animate-[bounce_0.6s_infinite_200ms] h-5" />
              <span className="w-1 bg-purple-400 rounded-full animate-[bounce_0.6s_infinite_300ms] h-2" />
              <span className="w-1 bg-blue-400 rounded-full animate-[bounce_0.6s_infinite_150ms] h-4" />
              <span className="w-1 bg-emerald-400 rounded-full animate-[bounce_0.6s_infinite_250ms] h-3" />
            </div>
          )}

          {/* Main Speak / Pause / Stop Buttons */}
          {!isPlaying ? (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={speakText}
              disabled={!textToSpeak}
              className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-600/20 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Listen Pitch</span>
            </motion.button>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={pauseSpeech}
                className="p-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold cursor-pointer shadow-md flex items-center gap-1"
                title={isPaused ? "Resume Speech" : "Pause Speech"}
              >
                {isPaused ? <Play className="w-3.5 h-3.5 fill-white" /> : <Pause className="w-3.5 h-3.5" />}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={stopSpeech}
                className="p-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold cursor-pointer shadow-md flex items-center gap-1"
                title="Stop Speech"
              >
                <Square className="w-3.5 h-3.5 fill-white" />
              </motion.button>
            </>
          )}

          {/* Voice Settings Toggle Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSettings(!showSettings)}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              showSettings
                ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                : 'bg-[#0d182a] hover:bg-[#13233a] text-slate-300 border-slate-800'
            }`}
            title="Voice Settings"
          >
            <Settings className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>

      {/* Voice Settings Expandable Drawer */}
      {showSettings && (
        <div className="mt-3 pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-slate-300 relative z-10">
          {/* Voice Selector */}
          <div>
            <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1">
              Voice Accent / Speaker
            </label>
            <select
              value={selectedVoice}
              onChange={(e) => {
                setSelectedVoice(e.target.value);
                if (isPlaying) stopSpeech();
              }}
              className="w-full bg-[#0d182a] border border-slate-800 rounded-xl p-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              {voices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>

          {/* Speed / Rate */}
          <div>
            <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1">
              Speech Speed: <span className="text-white">{rate}x</span>
            </label>
            <div className="flex items-center gap-1">
              {[0.8, 1, 1.2, 1.4].map((speed) => (
                <motion.button
                  key={speed}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setRate(speed);
                    if (isPlaying) stopSpeech();
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-all ${
                    rate === speed
                      ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                      : 'bg-[#0d182a] text-slate-300 border-slate-800 hover:bg-[#13233a]'
                  }`}
                >
                  {speed}x
                </motion.button>
              ))}
            </div>
          </div>

          {/* Auto Read Toggle */}
          <div className="flex items-center justify-between sm:justify-start sm:gap-2 self-end pb-0.5">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setAutoPlay(!autoPlay)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer w-full justify-center transition-all ${
                autoPlay
                  ? 'bg-emerald-950/80 border-emerald-800 text-emerald-300 shadow-md'
                  : 'bg-[#0d182a] border-slate-800 text-slate-400'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Auto-Speak AI Pitch</span>
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
};
