
import React from 'react';
import { Language } from '../types';

interface LanguageSelectorProps {
  current: Language;
  onSelect: (lang: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ current, onSelect }) => {
  const langs: { key: Language; label: string }[] = [
    { key: 'en', label: 'English' },
    { key: 'kn', label: 'ಕನ್ನಡ' },
    { key: 'hi', label: 'हिन्दी' },
  ];

  return (
    <div className="flex justify-center gap-2 mb-6">
      {langs.map((l) => (
        <button
          key={l.key}
          onClick={() => onSelect(l.key)}
          className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all border ${
            current === l.key 
              ? 'bg-brand-purple border-brand-purple text-white shadow-lg shadow-brand-purple/20' 
              : 'bg-transparent border-white/20 text-white/50 hover:border-white/40 hover:text-white'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSelector;
