
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Language } from '../types';

interface PrivacyAssistantProps {
  language: Language;
}

const PrivacyAssistant: React.FC<PrivacyAssistantProps> = ({ language }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setResponse(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        You are the MANAS360 Privacy Assistant. 
        Context: MANAS360 is an Indian mental health app. 
        Data Policy:
        1. Core health data (prescriptions, assessments) stays in India.
        2. Real-time AI chat is processed by Anthropic (USA).
        3. Video therapy is processed by Agora (Singapore).
        4. We follow India's Digital Personal Data Protection (DPDP) Act.
        
        The user language is ${language}. Please respond helpfully in that language or English if you can't.
        Keep the answer concise (under 80 words) and reassuring.
        
        User Query: ${query}
      `;

      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setResponse(result.text || "I'm sorry, I couldn't process that. Please check our privacy policy.");
    } catch (error) {
      console.error(error);
      setResponse("I'm having trouble connecting to the system. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">🛡️</span>
        <h3 className="font-bold text-sm text-white/80">Privacy Assistant</h3>
      </div>
      <p className="text-[11px] text-white/50 mb-4">
        Ask any questions about how MANAS360 handles your data or DPDP compliance.
      </p>
      
      <div className="relative">
        <input 
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          placeholder="e.g., Is my data safe?"
          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-purple transition-colors pr-10"
        />
        <button 
          onClick={handleAsk}
          disabled={isLoading}
          className="absolute right-2 top-1.5 p-1.5 text-brand-purple hover:text-brand-blue disabled:opacity-50 transition-colors"
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-brand-purple border-t-transparent rounded-full animate-spin"></div>
          ) : (
            '↗'
          )}
        </button>
      </div>

      {response && (
        <div className="p-4 bg-brand-purple/10 border border-brand-purple/20 rounded-xl animate-in">
          <p className="text-[11px] text-white/80 leading-relaxed italic">
            "{response}"
          </p>
        </div>
      )}
    </div>
  );
};

export default PrivacyAssistant;
