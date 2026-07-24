import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, ChevronDown, ChevronUp, PhoneOff, Lock, CheckCircle, ExternalLink } from 'lucide-react';

export const ScamAlertBanner: React.FC = () => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="bg-red-950/90 border-2 border-red-600 rounded-2xl p-5 text-white shadow-xl mb-8 transition-all">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-red-600 text-white rounded-xl animate-pulse">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <div className="inline-block bg-red-600 text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1">
              Peringatan Keamanan Utama (Scam Alert)
            </div>
            <h2 className="text-xl font-extrabold text-red-100 flex items-center gap-2">
              <span>WASPADA PENIPUAN CALL CENTER PALSU</span>
            </h2>
            <p className="text-sm text-red-200 mt-1">
              Nomor <span className="font-mono bg-red-900/80 text-yellow-300 px-2 py-0.5 rounded font-bold border border-yellow-500/50">+6283150537117</span> adalah <strong>PENIPUAN PANCINGAN (PHISHING)</strong>!
            </p>
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="p-2 hover:bg-red-900/60 rounded-lg text-red-200 hover:text-white transition-colors"
          aria-label="Toggle Detail Penipuan"
        >
          {expanded ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
        </button>
      </div>

      {expanded && (
        <div className="mt-5 pt-4 border-t border-red-800/80 space-y-4 text-sm">
          <div className="bg-red-900/50 p-4 rounded-xl border border-red-700/60 flex flex-col md:flex-row gap-4 items-start">
            <div className="p-2 bg-red-800/80 rounded-lg text-red-200 shrink-0">
              <PhoneOff className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-red-100 text-base mb-1">Mengapa Pesan Ini Berbahaya?</h3>
              <p className="text-red-200 leading-relaxed">
                Penipu kerap menebar komentar di forum/media sosial saat ada keluhan <em>"Kenapa mobile banking PermataTel tidak bisa dibuka"</em> dengan menyertakan nomor WhatsApp seluler (+6283150537117). Jika Anda menghubungi nomor tersebut, penipu akan berpura-pura menjadi Petugas CS dan meminta <strong>OTP, User ID, PIN, atau Foto Kartu Debit</strong> untuk membobol saldo Anda.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-emerald-950/80 border border-emerald-600/60 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 font-bold text-emerald-300 mb-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span>FAKTA RESMI PERMATABANK</span>
              </div>
              <ul className="text-xs text-emerald-100 space-y-1.5 list-disc list-inside">
                <li>Call Center Resmi PermataTel adalah <strong>1500111</strong>.</li>
                <li>WhatsApp Resmi (+6281299990111) wajib memiliki <strong>Centang Hijau/Biru (Verified)</strong>.</li>
                <li>Petugas Bank TIDAK PERNAH meminta OTP, PIN, atau Password.</li>
              </ul>
            </div>

            <div className="bg-amber-950/80 border border-amber-600/60 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 font-bold text-amber-300 mb-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <span>TINDAKAN DIBUTUHKAN JIKA TERLANJUR WA</span>
              </div>
              <ul className="text-xs text-amber-100 space-y-1.5 list-disc list-inside">
                <li>Jangan kirimkan kode OTP / SMS konfirmasi apapun.</li>
                <li>Segera Blokir & Laporkan nomor penipu di WhatsApp.</li>
                <li>Jika sempat mengisi data, hubungi PermataTel <strong>1500111</strong> untuk blokir kartu/rekening.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
