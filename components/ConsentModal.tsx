
import React from 'react';
import { TranslationSet, Language, Consents } from '../types';
import LanguageSelector from './LanguageSelector';
import ServiceCard from './ServiceCard';

interface ConsentModalProps {
  t: TranslationSet;
  language: Language;
  setLanguage: (lang: Language) => void;
  consents: Consents;
  onToggle: (key: keyof Consents) => void;
  onSave: () => void;
  onSkip: () => void;
}

const ConsentModal: React.FC<ConsentModalProps> = ({
  t,
  language,
  setLanguage,
  consents,
  onToggle,
  onSave,
  onSkip,
}) => {
  const selectedCount = Object.values(consents).filter(Boolean).length;

  return (
    <div className="w-full max-w-md bg-brand-dark rounded-3xl overflow-hidden shadow-2xl border border-white/10 animate-in overflow-y-auto max-h-[90vh]">
      <div className="p-8 text-center pb-0">
        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-brand-purple to-brand-blue rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-lg shadow-brand-purple/20">
          🌐
        </div>
        <h2 className={`text-xl font-bold mb-2 ${language !== 'en' ? 'font-' + language : ''}`}>
          {t.headerTitle}
        </h2>
        <p className="text-xs text-white/50 leading-relaxed mb-6">
          {t.headerSubtitle}
        </p>

        <LanguageSelector current={language} onSelect={setLanguage} />
      </div>

      <div className="px-6 space-y-4">
        <div className="bg-brand-gold/10 border border-brand-gold/20 p-4 rounded-2xl flex gap-3 items-start">
          <span className="text-xl">🔒</span>
          <p className="text-[11px] text-brand-gold leading-relaxed" dangerouslySetInnerHTML={{ __html: t.introText }} />
        </div>

        <ServiceCard
          icon="🤖"
          title={t.aiTitle}
          provider={t.aiProvider}
          isSelected={consents.ai}
          onToggle={() => onToggle('ai')}
          toggleLabel={t.aiToggleLabel}
          accentColor="bg-gradient-to-br from-brand-purple to-brand-purple/60"
          details={[
            { label: t.aiDataLabel, value: t.aiDataValue },
            { label: t.aiPurposeLabel, value: t.aiPurposeValue },
            { label: t.aiSecurityLabel, value: t.aiSecurityValue, secure: true },
          ]}
        />

        <ServiceCard
          icon="📹"
          title={t.videoTitle}
          provider={t.videoProvider}
          isSelected={consents.video}
          onToggle={() => onToggle('video')}
          toggleLabel={t.videoToggleLabel}
          accentColor="bg-gradient-to-br from-brand-blue to-brand-blue/60"
          details={[
            { label: t.videoDataLabel, value: t.videoDataValue },
            { label: t.videoPurposeLabel, value: t.videoPurposeValue },
            { label: t.videoSecurityLabel, value: t.videoSecurityValue, secure: true },
          ]}
        />

        <div className="bg-brand-green/10 border border-brand-green/20 p-4 rounded-2xl flex gap-3 items-center">
          <span className="text-2xl">🇮🇳</span>
          <p className="text-[11px] text-brand-green/90 leading-tight" dangerouslySetInnerHTML={{ __html: t.indiaNotice }} />
        </div>
      </div>

      <div className="p-6 bg-black/20 mt-6 border-t border-white/5">
        <div className="flex justify-between items-center mb-6 px-2">
          <div className="text-center">
            <span className="block text-xl font-bold text-brand-blue leading-none">{selectedCount}</span>
            <span className="text-[10px] uppercase text-white/40 font-bold tracking-wider">{t.consentCountLabel}</span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-bold text-white/80 leading-none">2</span>
            <span className="text-[10px] uppercase text-white/40 font-bold tracking-wider">{t.servicesLabel}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={onSkip}
            className="flex-1 py-3 text-sm font-semibold rounded-xl border border-white/10 hover:bg-white/5 transition-colors"
          >
            {t.skipBtn}
          </button>
          <button 
            onClick={onSave}
            className="flex-1 py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue hover:opacity-90 transition-opacity shadow-lg shadow-brand-purple/20"
          >
            {t.continueBtn}
          </button>
        </div>
        
        <div className="text-center mt-4">
          <a href="#" className="text-[10px] text-brand-purple hover:underline">{t.learnMoreLink}</a>
        </div>
      </div>
    </div>
  );
};

export default ConsentModal;
