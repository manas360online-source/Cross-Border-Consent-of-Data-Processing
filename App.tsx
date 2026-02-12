
import React, { useState, useCallback } from 'react';
import { AppView, Language, Consents } from './types';
import { TRANSLATIONS } from './constants/translations';
import ConsentModal from './components/ConsentModal';
import ConfirmationModal from './components/ConfirmationModal';
import SettingsModal from './components/SettingsModal';
import PrivacyAssistant from './components/PrivacyAssistant';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('consent');
  const [language, setLanguage] = useState<Language>('en');
  const [consents, setConsents] = useState<Consents>({
    ai: false,
    video: false,
  });

  const t = TRANSLATIONS[language];

  const handleToggleConsent = useCallback((key: keyof Consents) => {
    setConsents((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleSaveConsents = useCallback(() => {
    setCurrentView('confirmation');
  }, []);

  const handleSkipConsents = useCallback(() => {
    if (confirm('Without these consents, AI Chat and Video therapy will be unavailable. You can enable them later in settings. Continue?')) {
      setConsents({ ai: false, video: false });
      setCurrentView('none');
    }
  }, []);

  const handleCloseConfirmation = useCallback(() => {
    setCurrentView('none');
  }, []);

  const openSettings = useCallback(() => {
    setCurrentView('settings');
  }, []);

  const closeSettings = useCallback(() => {
    setCurrentView('none');
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-brand-dark to-brand-navy">
      {/* Demo Controls */}
      <div className="fixed top-4 left-4 z-50 flex flex-col gap-2 bg-black/40 p-4 rounded-xl border border-white/10 backdrop-blur-md">
        <h4 className="text-[10px] uppercase font-bold text-brand-gold tracking-widest mb-1">Demo Dashboard</h4>
        <button 
          onClick={() => setCurrentView('consent')} 
          className={`px-3 py-1.5 text-xs rounded border transition-all ${currentView === 'consent' ? 'bg-brand-purple border-brand-purple text-white' : 'bg-white/5 border-white/20 text-white/70 hover:bg-white/10'}`}
        >
          Consent Onboarding
        </button>
        <button 
          onClick={() => setCurrentView('confirmation')} 
          className={`px-3 py-1.5 text-xs rounded border transition-all ${currentView === 'confirmation' ? 'bg-brand-purple border-brand-purple text-white' : 'bg-white/5 border-white/20 text-white/70 hover:bg-white/10'}`}
        >
          Success Overlay
        </button>
        <button 
          onClick={() => setCurrentView('settings')} 
          className={`px-3 py-1.5 text-xs rounded border transition-all ${currentView === 'settings' ? 'bg-brand-purple border-brand-purple text-white' : 'bg-white/5 border-white/20 text-white/70 hover:bg-white/10'}`}
        >
          Privacy Settings
        </button>
        <button 
          onClick={() => setCurrentView('none')} 
          className="px-3 py-1.5 text-xs rounded border bg-white/5 border-white/20 text-white/70 hover:bg-white/10 transition-all"
        >
          Simulate Main App
        </button>
      </div>

      {/* Main Views */}
      {currentView === 'consent' && (
        <ConsentModal 
          t={t} 
          language={language} 
          setLanguage={setLanguage} 
          consents={consents}
          onToggle={handleToggleConsent}
          onSave={handleSaveConsents}
          onSkip={handleSkipConsents}
        />
      )}

      {currentView === 'confirmation' && (
        <ConfirmationModal t={t} onClose={handleCloseConfirmation} />
      )}

      {currentView === 'settings' && (
        <SettingsModal 
          t={t} 
          consents={consents} 
          onToggle={handleToggleConsent} 
          onClose={closeSettings} 
        />
      )}

      {currentView === 'none' && (
        <div className="text-center animate-in">
          <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-brand-purple to-brand-blue">
            Welcome to MANAS360
          </h1>
          <p className="text-white/60 mb-8 max-w-md mx-auto">
            Your mental health journey starts here. Your data is protected under DPDP Act compliance.
          </p>
          <div className="flex justify-center gap-4">
            <button 
              onClick={openSettings}
              className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full border border-white/10 transition-all text-sm font-medium"
            >
              Privacy Settings
            </button>
            <button className="px-6 py-2 bg-brand-purple hover:bg-brand-purple/80 rounded-full transition-all text-sm font-medium shadow-lg shadow-brand-purple/20">
              Start Therapy
            </button>
          </div>
          
          <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-2xl max-w-lg mx-auto backdrop-blur-sm">
             <PrivacyAssistant language={language} />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
