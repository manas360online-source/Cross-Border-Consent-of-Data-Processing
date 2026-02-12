
import React from 'react';

interface ServiceCardProps {
  icon: string;
  title: string;
  provider: string;
  details: { label: string; value: string; secure?: boolean }[];
  toggleLabel: string;
  isSelected: boolean;
  onToggle: () => void;
  accentColor: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  provider,
  details,
  toggleLabel,
  isSelected,
  onToggle,
  accentColor,
}) => {
  return (
    <div 
      className={`p-5 rounded-2xl border transition-all duration-300 ${
        isSelected 
          ? 'bg-brand-green/5 border-brand-green' 
          : 'bg-white/[0.03] border-white/10 hover:border-white/20'
      }`}
    >
      <div className="flex gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-inner ${accentColor}`}>
          {icon}
        </div>
        <div>
          <h3 className="text-white font-semibold">{title}</h3>
          <p className="text-xs text-white/50">{provider}</p>
        </div>
      </div>

      <div className="space-y-2 bg-black/20 rounded-xl p-3 mb-4">
        {details.map((d, i) => (
          <div key={i} className="flex justify-between text-[11px] py-1 border-b border-white/5 last:border-0">
            <span className="text-white/40">{d.label}</span>
            <span className={`font-medium ${d.secure ? 'text-brand-green' : 'text-white'}`}>{d.value}</span>
          </div>
        ))}
      </div>

      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
          isSelected ? 'bg-brand-green/20' : 'bg-black/20'
        }`}
      >
        <span className={`text-xs font-medium ${isSelected ? 'text-brand-green' : 'text-white'}`}>
          {toggleLabel}
        </span>
        <div className={`w-10 h-6 rounded-full relative transition-colors ${isSelected ? 'bg-brand-green' : 'bg-white/20'}`}>
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isSelected ? 'left-5' : 'left-1'}`} />
        </div>
      </button>
    </div>
  );
};

export default ServiceCard;
