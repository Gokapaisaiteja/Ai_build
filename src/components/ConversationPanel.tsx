import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  MessageSquare,
  Sparkles,
  Trash2,
  Zap,
  PlayCircle,
  Loader2,
  Mic,
  Volume2,
  Radio,
} from 'lucide-react';
import { QUICK_TEST_SCENARIOS } from '../data/testScenarios';
import { TestScenario } from '../types';

interface ConversationPanelProps {
  transcript: string;
  onTranscriptChange: (text: string) => void;
  onAnalyze: () => void;
  onClear: () => void;
  isAnalyzing: boolean;
  consentGiven: boolean;
  onSelectScenario: (scenario: TestScenario) => void;
}

export const ConversationPanel: React.FC<ConversationPanelProps> = ({
  transcript,
  onTranscriptChange,
  onAnalyze,
  onClear,
  isAnalyzing,
  consentGiven,
  onSelectScenario,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [isPlayingInput, setIsPlayingInput] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  // Example customer quick action chips explicitly requested
  const exampleChips = [
    "How does Pay-in-3 work?",
    "KYC requirements",
    "I'm not interested",
    "I want to apply",
    "I'll complete it tomorrow",
  ];

  // Initialize Web Speech Recognition if available
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
          setIsListening(true);
          setVoiceError(null);
        };

        recognition.onresult = (event: any) => {
          let fullTranscript = '';
          for (let i = 0; i < event.results.length; i++) {
            fullTranscript += event.results[i][0].transcript;
          }
          if (fullTranscript.trim()) {
            onTranscriptChange(fullTranscript);
          }
        };

        recognition.onerror = (event: any) => {
          console.error('[SpeechRecognition] Error:', event.error);
          setIsListening(false);
          if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            setVoiceError('Microphone permission denied. Please allow microphone access in your browser.');
          } else if (event.error !== 'no-speech') {
            setVoiceError(`Voice input error: ${event.error}`);
          }
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      } else {
        setVoiceError('Speech recognition is not supported natively in this browser.');
      }
    }
  }, [onTranscriptChange]);

  const toggleListening = () => {
    setVoiceError(null);
    if (!recognitionRef.current) {
      setVoiceError('Speech recognition API is not available in this browser. Please type your message.');
      return;
    }

    if (isListening) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.warn('Error stopping speech recognition:', e);
      }
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e: any) {
        if (e.name === 'InvalidStateError' || e.message?.includes('already started')) {
          setIsListening(true);
        } else {
          console.error('Error starting speech recognition:', e);
          setVoiceError(`Failed to start microphone: ${e.message}`);
          setIsListening(false);
        }
      }
    }
  };

  // Play Customer Input Aloud
  const speakCustomerInput = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !transcript) return;

    if (isPlayingInput) {
      window.speechSynthesis.cancel();
      setIsPlayingInput(false);
      (window as any)._activeUtterance = null;
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(transcript);
    (window as any)._activeUtterance = utterance;

    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(
      (v) => v.lang.includes('en-IN') || v.lang.includes('en-US') || v.name.includes('Google')
    );
    if (preferred) utterance.voice = preferred;

    utterance.onstart = () => setIsPlayingInput(true);
    utterance.onend = () => {
      setIsPlayingInput(false);
      (window as any)._activeUtterance = null;
    };
    utterance.onerror = () => {
      setIsPlayingInput(false);
      (window as any)._activeUtterance = null;
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleChipClick = (promptText: string) => {
    // Check if scenario matches promptText or update transcript directly
    const matchedScenario = QUICK_TEST_SCENARIOS.find((s) =>
      s.transcript.toLowerCase().includes(promptText.toLowerCase())
    );
    if (matchedScenario) {
      onSelectScenario(matchedScenario);
    } else {
      onTranscriptChange(
        `Customer asks: "${promptText}". I need details on Pay-in-3 interest rates, fees, and instant processing.`
      );
    }
  };

  return (
    <div className="bg-[#0d182a]/90 backdrop-blur-md rounded-2xl border border-slate-800/80 shadow-xl p-5 flex flex-col h-full text-slate-100 relative overflow-hidden">
      {/* Top accent line */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-blue-600 via-purple-500 to-blue-600" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3.5 mb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-blue-950/80 border border-blue-800/60 text-blue-400 rounded-xl shadow-md shadow-blue-500/10">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Customer Conversation</h3>
            <p className="text-xs text-slate-400">AI-assisted sales interaction</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Read Input Aloud Button */}
          {transcript && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={speakCustomerInput}
              className={`px-2.5 py-1.5 text-xs font-bold rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
                isPlayingInput
                  ? 'bg-emerald-600 text-white border-emerald-500 animate-pulse'
                  : 'text-slate-300 bg-[#070f1e] hover:bg-[#111e33] border-slate-800'
              }`}
              title="Speak Customer Input Aloud"
            >
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isPlayingInput ? 'Stop' : 'Read Input'}</span>
            </motion.button>
          )}

          {/* Clear Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onClear}
            disabled={!transcript && !isAnalyzing}
            className="px-3 py-1.5 text-xs font-bold text-slate-400 hover:text-white bg-[#070f1e] hover:bg-[#111e33] border border-slate-800 rounded-xl transition-all flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-400" />
            <span>Clear</span>
          </motion.button>
        </div>
      </div>

      {/* Quick Action Example Chips */}
      <div className="mb-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-purple-300 uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 text-purple-400 fill-purple-400" />
            <span>Example Customer Prompts</span>
          </div>

          {/* Speech Mic Circular Voice UI Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleListening}
            className={`p-2.5 rounded-full border transition-all cursor-pointer flex items-center justify-center ${
              isListening
                ? 'bg-red-600 text-white border-red-500 animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.6)] ring-2 ring-red-400/40'
                : 'bg-[#070f1e] hover:bg-blue-950/80 text-blue-400 border-blue-800/80 shadow-[0_0_15px_rgba(59,130,246,0.25)]'
            }`}
            title="Toggle Voice Input Microphone"
          >
            {isListening ? (
              <Radio className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Mic className="w-4 h-4 text-blue-400" />
            )}
          </motion.button>
        </div>

        {/* Quick action chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {exampleChips.map((chip, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleChipClick(chip)}
              className="px-2.5 py-1 bg-[#070f1e]/90 hover:bg-[#112038] hover:border-blue-500/60 text-slate-300 border border-slate-800 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <PlayCircle className="w-3 h-3 text-blue-400" />
              <span>"{chip}"</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Voice Error Alert Banner */}
      {voiceError && (
        <div className="mb-3 p-2.5 bg-amber-950/80 border border-amber-800/80 rounded-xl text-[11px] text-amber-200 flex items-center justify-between gap-2 shadow-md">
          <span>⚠️ {voiceError}</span>
          <button
            onClick={() => setVoiceError(null)}
            className="text-[10px] text-amber-400 hover:text-white font-bold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Visually Prominent Textarea */}
      <div className="flex-1 flex flex-col mb-4 relative">
        <textarea
          value={transcript}
          onChange={(e) => onTranscriptChange(e.target.value)}
          placeholder={`Enter customer statement or select quick prompts above... e.g. "I want to know how Pay-in-3 works, but I'm worried about hidden charges."`}
          rows={6}
          className={`w-full flex-1 p-4 bg-[#070f1e] border rounded-2xl text-xs text-white placeholder-slate-500 leading-relaxed focus:outline-none focus:ring-2 font-sans resize-none transition-all shadow-inner ${
            isListening
              ? 'border-red-500/80 ring-2 ring-red-500/20 bg-red-950/10'
              : 'border-slate-800 focus:border-blue-500/80 focus:ring-blue-500/20'
          }`}
        />

        {isListening && (
          <div className="absolute bottom-3 right-3 bg-red-600/90 text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg animate-pulse">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            <span>Listening to voice speech input...</span>
          </div>
        )}
      </div>

      {/* Consent Notice & Primary Action Button */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[11px] text-slate-400">
          {!consentGiven ? (
            <span className="text-amber-400 font-bold">
              ⚠️ Consent required! Grant consent in top bar to analyze.
            </span>
          ) : (
            <span className="text-emerald-400 font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-400 inline" />
              <span>Real-time voice output ready • RAG Knowledge Base active</span>
            </span>
          )}
        </p>

        {/* Primary Action Button: Rich Blue-Violet Gradient */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAnalyze}
          disabled={!transcript.trim() || !consentGiven || isAnalyzing}
          className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer border border-blue-400/20"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Analyzing & Generating...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-purple-200 fill-purple-200" />
              <span>Analyze Conversation</span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
};
