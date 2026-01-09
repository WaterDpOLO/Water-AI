
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';

// Custom decoders for PCM audio stream
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

const VoiceAssistant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcription, setTranscription] = useState('');
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const stopSession = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (outputAudioContextRef.current) {
      outputAudioContextRef.current.close();
      outputAudioContextRef.current = null;
    }
    setIsActive(false);
    setIsConnecting(false);
  };

  const startSession = async () => {
    setIsConnecting(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = inputCtx;
      outputAudioContextRef.current = outputCtx;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setIsConnecting(false);
            setIsActive(true);
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Text transcription support
            if (message.serverContent?.outputTranscription) {
                setTranscription(prev => prev + ' ' + message.serverContent?.outputTranscription?.text);
            }

            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              const outCtx = outputAudioContextRef.current;
              if (!outCtx) return;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outCtx.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), outCtx, 24000, 1);
              const source = outCtx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outCtx.destination);
              source.addEventListener('ended', () => sourcesRef.current.delete(source));
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              for (const s of sourcesRef.current) { s.stop(); }
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => {
            console.error("Live Error:", e);
            stopSession();
          },
          onclose: () => {
            stopSession();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          outputAudioTranscription: {},
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
          systemInstruction: 'Eres un tutor escolar conversacional. Responde de forma clara y amable en español. Ayuda al estudiante a repasar sus temas hablando. Mantén las respuestas breves para que sea una conversación fluida.'
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
      setIsConnecting(false);
      alert("Necesitamos permisos de micrófono para esta función.");
    }
  };

  useEffect(() => {
    return () => stopSession();
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-12 py-10 animate-in fade-in duration-1000">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">Voz en Tiempo Real</h2>
        <p className="text-slate-500 text-lg">Habla con EduMind para practicar idiomas o repasar conceptos sin usar el teclado.</p>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative mb-10">
          <div className={`w-48 h-48 rounded-full flex items-center justify-center transition-all duration-500 ${
            isActive ? 'bg-indigo-600 shadow-[0_0_80px_rgba(79,70,229,0.4)]' : 'bg-slate-200'
          }`}>
            <button
              onClick={isActive ? stopSession : startSession}
              disabled={isConnecting}
              className={`w-40 h-40 rounded-full flex items-center justify-center text-5xl transition-transform hover:scale-105 active:scale-95 ${
                isActive ? 'bg-white text-indigo-600' : 'bg-indigo-600 text-white'
              }`}
            >
              {isConnecting ? (
                <i className="fas fa-spinner animate-spin text-3xl"></i>
              ) : (
                <i className={`fas ${isActive ? 'fa-stop' : 'fa-microphone'}`}></i>
              )}
            </button>
          </div>
          
          {isActive && (
            <div className="absolute -inset-4 border-2 border-indigo-500 rounded-full animate-ping opacity-20"></div>
          )}
        </div>

        <div className="text-center">
          <p className={`font-bold text-xl mb-2 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
            {isConnecting ? 'Conectando con EduMind...' : isActive ? 'EduMind te está escuchando...' : 'Pulsa para iniciar conversación'}
          </p>
          <p className="text-slate-400 text-sm">Asegúrate de estar en un lugar tranquilo.</p>
        </div>
      </div>

      {isActive && (
        <div className="glass-panel p-6 rounded-3xl bg-indigo-50/50 border-indigo-100 min-h-[120px] max-h-[300px] overflow-y-auto">
          <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">Transcripción en vivo</h4>
          <p className="text-slate-700 italic leading-relaxed">
            {transcription || "Esperando respuesta..."}
          </p>
        </div>
      )}
    </div>
  );
};

export default VoiceAssistant;
