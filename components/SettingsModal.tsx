
import React from 'react';
import { TranslationSet, Consents } from '../types';

interface SettingsModalProps {
  t: TranslationSet;
  consents: Consents;
  onToggle: (key: keyof Consents) => void;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ t, consents, onToggle, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-dark/95">
      <div className="w-full max-w-md bg-brand-dark border border-white/10 rounded-3xl overflow-hidden shadow-2xl animate-in flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-xl">
              ⚙️
            </div>
            <div>
              <h2 className="font-bold text-lg">Privacy Settings</h2>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Data Control Center</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/40 hover:text-white">
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
          {/* AI Setting */}
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🤖</span>
                <h3 className="font-semibold">{t.aiTitle}</h3>
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${consents.ai ? 'bg-brand-green/20 text-brand-green' : 'bg-red-500/20 text-red-500'}`}>
                {consents.ai ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            <p className="text-xs text-white/50 leading-relaxed mb-6">
              Allows MANAS360 to process your chat messages through Anthropic's AI servers (United States).
            </p>
            <div 
              onClick={() => onToggle('ai')}
              className="flex items-center justify-between p-3 bg-black/20 rounded-xl cursor-pointer hover:bg-black/30 transition-colors"
            >
              <span className="text-xs font-medium">Enable AI Chat Support</span>
              <div className={`w-10 h-6 rounded-full relative transition-colors ${consents.ai ? 'bg-brand-green' : 'bg-white/10'}`}>
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${consents.ai ? 'left-5' : 'left-1'}`} />
              </div>
            </div>
          </div>

          {/* Video Setting */}
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📹</span>
                <h3 className="font-semibold">{t.videoTitle}</h3>
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${consents.video ? 'bg-brand-green/20 text-brand-green' : 'bg-red-500/20 text-red-500'}`}>
                {consents.video ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            <p className="text-xs text-white/50 leading-relaxed mb-6">
              Allows MANAS360 to stream video through Agora servers (Singapore) for live therapy sessions.
            </p>
            <div 
              onClick={() => onToggle('video')}
              className="flex items-center justify-between p-3 bg-black/20 rounded-xl cursor-pointer hover:bg-black/30 transition-colors"
            >
              <span className="text-xs font-medium">Enable Video Sessions</span>
              <div className={`w-10 h-6 rounded-full relative transition-colors ${consents.video ? 'bg-brand-green' : 'bg-white/10'}`}>
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${consents.video ? 'left-5' : 'left-1'}`} />
              </div>
            </div>
          </div>

          {/* India Notice */}
          <div className="flex gap-4 p-4 bg-brand-green/5 border border-brand-green/20 rounded-2xl">
             <span className="text-2xl">🇮🇳</span>
             <div>
               <p className="text-[11px] text-white/80 font-semibold mb-1">Local Data Residency</p>
               <p className="text-[10px] text-white/50">Your core health records, prescriptions, and assessments never leave Indian territory.</p>
             </div>
          </div>
        </div>

        <div className="p-6 bg-black/20 border-t border-white/5 flex gap-3 mt-auto">
          <button 
            onClick={() => alert('Exporting your data... Check your email shortly.')}
            className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-colors"
          >
            📥 Export Data
          </button>
          <button 
            onClick={onClose}
            className="flex-1 py-3 bg-brand-purple rounded-xl text-xs font-bold shadow-lg shadow-brand-purple/20 transition-all hover:scale-[1.02]"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
