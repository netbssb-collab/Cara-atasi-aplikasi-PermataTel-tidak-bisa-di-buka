import React from 'react';
import { OFFICIAL_DIRECTORY_DATA, FAKE_SCAM_NUMBERS } from '../data/diagnosticData';
import { PhoneCall, MessageSquare, Globe, Mail, Instagram, Twitter, ShieldCheck, AlertOctagon, ExternalLink } from 'lucide-react';

export const OfficialDirectory: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'call_center': return <PhoneCall className="w-5 h-5 text-emerald-400" />;
      case 'whatsapp': return <MessageSquare className="w-5 h-5 text-emerald-400" />;
      case 'website': return <Globe className="w-5 h-5 text-blue-400" />;
      case 'email': return <Mail className="w-5 h-5 text-blue-400" />;
      case 'instagram': return <Instagram className="w-5 h-5 text-pink-400" />;
      case 'twitter': return <Twitter className="w-5 h-5 text-sky-400" />;
      default: return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Official Directory */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Direktori Kontak Resmi PermataBank</h2>
            <p className="text-xs text-slate-400">Selalu gunakan kanal layanan terverifikasi berikut untuk keperluan perbankan Anda.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {OFFICIAL_DIRECTORY_DATA.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-950 border border-slate-800 hover:border-emerald-500/50 p-4 rounded-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-slate-900 rounded-lg">
                      {getIcon(item.type)}
                    </div>
                    <span className="font-bold text-slate-200 text-sm">{item.name}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-950 text-emerald-300 border border-emerald-700/60 px-2 py-0.5 rounded-full">
                    RESMI
                  </span>
                </div>

                <div className="text-base font-extrabold text-emerald-400 font-mono my-2 tracking-wide">
                  {item.value}
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.notes}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-900 flex justify-end">
                {item.type === 'call_center' && (
                  <a
                    href={`tel:${item.value.replace(/[^0-9]/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span>Telepon Sekarang</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {item.type === 'whatsapp' && (
                  <a
                    href="https://wa.me/6281299990111"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span>Buka WhatsApp Resmi</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {item.type === 'website' && (
                  <a
                    href={item.value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>Kunjungi Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scam Comparison Section */}
      <div className="bg-red-950/40 border border-red-900/80 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-red-600/20 text-red-400 rounded-xl border border-red-500/30">
            <AlertOctagon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-red-100">Ciri-Ciri Nomor / Akun Penipu</h2>
            <p className="text-xs text-red-300">Waspadai kontak yang mengatasnamakan PermataTel dengan ciri-ciri berikut.</p>
          </div>
        </div>

        <div className="space-y-3">
          {FAKE_SCAM_NUMBERS.map((scam, idx) => (
            <div key={idx} className="bg-slate-950/80 border border-red-900/60 p-4 rounded-xl">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono font-bold text-red-400 text-sm">{scam.number}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-red-900/80 text-red-200 border border-red-700 px-2 py-0.5 rounded-full">
                  PALSU / PENIPUAN
                </span>
              </div>
              <h3 className="text-xs font-bold text-slate-200 mb-1">{scam.label}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{scam.modus}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
