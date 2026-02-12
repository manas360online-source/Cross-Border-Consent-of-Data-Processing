
import React from 'react';
import { TranslationSet } from '../types';

interface ConfirmationModalProps {
  t: TranslationSet;
  onClose: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ t, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-dark/90 backdrop-blur-md">
      <div className="w-full max-w-sm bg-brand-dark border border-white/10 rounded-3xl p-8 text-center shadow-2xl animate-in">
        <div className="w-20 h-20 mx-auto bg-gradient-to-br from-brand-green to-emerald-400 rounded-full flex items-center justify-center text-4xl mb-6 shadow-xl shadow-brand-green/20">
          ✓
        </div>
        <h2 className="text-2xl font-bold mb-4">{t.confirmTitle}</h2>
        <p className="text-sm text-white/50 leading-relaxed mb-8">
          {t.confirmText}
        </p>
        <button
          onClick={onClose}
          className="w-full py-4 bg-gradient-to-r from-brand-purple to-brand-blue rounded-2xl font-bold text-white shadow-lg shadow-brand-purple/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          {t.confirmBtn}
        </button>
      </div>
    </div>
  );
};

export default ConfirmationModal;
