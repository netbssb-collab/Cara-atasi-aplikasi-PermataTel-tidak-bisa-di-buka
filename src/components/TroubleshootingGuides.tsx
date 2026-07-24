import React, { useState } from 'react';
import { DIAGNOSTIC_RESULTS } from '../data/diagnosticData';
import { ChevronDown, ChevronUp, Smartphone, Shield, Wifi, RefreshCw, Lock, AlertOctagon } from 'lucide-react';

export const TroubleshootingGuides: React.FC = () => {
  const [openCard, setOpenCard] = useState<string | null>('res_developer_options');

  const toggleCard = (id: string) => {
    setOpenCard(openCard === id ? null : id);
  };

  const guides = Object.values(DIAGNOSTIC_RESULTS);

  const getIcon = (id: string) => {
    switch (id) {
      case 'res_developer_options':
        return <Smartphone className="w-5 h-5 text-amber-400" />;
      case 'res_maintenance':
        return <RefreshCw className="w-5 h-5 text-blue-400" />;
      case 'res_update':
        return <DownloadIcon className="w-5 h-5 text-emerald-400" />;
      case 'res_clear_cache':
        return <WrenchIcon className="w-5 h-5 text-purple-400" />;
      case 'res_vpn':
        return <Wifi className="w-5 h-5 text-indigo-400" />;
      case 'res_root_jailbreak':
        return <Shield className="w-5 h-5 text-red-400" />;
      case 'res_account_lock':
        return <Lock className="w-5 h-5 text-amber-400" />;
      default:
        return <AlertOctagon className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl mb-8">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-100">Katalog Panduan & Solusi Teknis Mobile Banking</h2>
        <p className="text-xs text-slate-400">Pilih topik masalah di bawah ini untuk melihat langkah perbaikan mandiri di Android & iOS.</p>
      </div>

      <div className="space-y-3">
        {guides.map((item) => {
          const isOpen = openCard === item.id;
          return (
            <div
              key={item.id}
              className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/60 transition-all"
            >
              <button
                onClick={() => toggleCard(item.id)}
                className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg shrink-0">
                    {getIcon(item.id)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-100">{item.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-1">{item.cause}</p>
                  </div>
                </div>

                <div className="text-slate-400 shrink-0 ml-2">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {isOpen && (
                <div className="p-4 bg-slate-900/90 border-t border-slate-800 space-y-4 text-xs">
                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-800/80">
                    <span className="font-bold text-blue-400 block mb-1">Penyebab Masalah:</span>
                    <p className="text-slate-300 leading-relaxed">{item.cause}</p>
                  </div>

                  <div>
                    <span className="font-bold text-slate-200 block mb-2">Langkah Perbaikan Mandiri:</span>
                    <ol className="space-y-2 text-slate-300 list-decimal list-inside pl-1">
                      {item.steps.map((step, idx) => (
                        <li key={idx} className="leading-relaxed">{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const DownloadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const WrenchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
