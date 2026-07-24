import React, { useState } from 'react';
import { Search, ShieldCheck, ShieldAlert, AlertCircle, Phone, CheckCircle2, XCircle } from 'lucide-react';
import { VerificationResult } from '../types';

export const ContactVerifier: React.FC = () => {
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/verify-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: inputQuery }),
      });

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error('Error verifying contact:', err);
      // Fallback client check if server fails
      const queryLower = inputQuery.toLowerCase().replace(/[\s\-\(\)]/g, '');
      if (queryLower.includes('83150537117')) {
        setResult({
          status: 'SCAM',
          query: inputQuery,
          message: '⚠️ BAHAYA! Nomor ini (+6283150537117) TERKONFIRMASI PENIPUAN / SCAM AKUN PALSU!',
          details: 'Nomor seluler biasa seperti +62831... yang mengaku Call Center PermataTel via WhatsApp adalah modus penipuan pancingan (phishing) untuk mencuri OTP, PIN, dan Password PermataMobile X Anda.',
          action: 'JANGAN hubungi nomor ini. Jangan pernah memberikan OTP, PIN, CVV, atau Password kepada siapapun!'
        });
      } else if (queryLower.includes('1500111')) {
        setResult({
          status: 'OFFICIAL',
          query: inputQuery,
          message: '✅ TERVERIFIKASI RESMI: PermataTel Call Center (1500111)',
          details: 'Layanan Resmi 24 Jam PermataBank.',
          action: 'Aman untuk dihubungi.'
        });
      } else {
        setResult({
          status: 'SUSPICIOUS',
          query: inputQuery,
          message: '🚨 WASPADA! Nomor Seluler / WhatsApp Tidak Resmi',
          details: 'Call Center Resmi PermataTel adalah 1500111. PermataBank TIDAK PERNAH menggunakan nomor HP perorangan atau WhatsApp biasa untuk melayanan aduan gangguan.',
          action: 'Gunakan nomor resmi 1500111.'
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const quickCheck = (number: string) => {
    setInputQuery(number);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-100">Cek Keaslian Kontak & Nomor WhatsApp</h2>
          <p className="text-xs text-slate-400">Verifikasi apakah nomor telepon, WhatsApp, atau media sosial yang Anda terima resmi dari PermataBank.</p>
        </div>
      </div>

      <form onSubmit={handleVerify} className="space-y-4">
        <div className="relative">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Masukkan nomor telepon / WA (contoh: +6283150537117 atau 1500111)..."
            className="w-full bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 text-sm rounded-xl py-3.5 pl-4 pr-28 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={loading || !inputQuery.trim()}
            className="absolute right-1.5 top-1.5 bottom-1.5 px-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium text-xs rounded-lg transition-colors flex items-center gap-1.5"
          >
            {loading ? (
              <span className="inline-block animate-spin font-bold">↻</span>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Verifikasi</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span>Uji cepat:</span>
          <button
            type="button"
            onClick={() => quickCheck('+6283150537117')}
            className="px-2.5 py-1 bg-red-950/60 hover:bg-red-900/80 text-red-300 border border-red-800/60 rounded-md transition-colors font-mono"
          >
            +6283150537117 (Scam)
          </button>
          <button
            type="button"
            onClick={() => quickCheck('1500111')}
            className="px-2.5 py-1 bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-800/60 rounded-md transition-colors font-mono"
          >
            1500111 (Resmi)
          </button>
          <button
            type="button"
            onClick={() => quickCheck('+6281299990111')}
            className="px-2.5 py-1 bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-800/60 rounded-md transition-colors font-mono"
          >
            +6281299990111 (WA Resmi)
          </button>
        </div>
      </form>

      {result && (
        <div
          className={`mt-6 p-5 rounded-xl border ${
            result.status === 'SCAM'
              ? 'bg-red-950/90 border-red-600 text-red-100'
              : result.status === 'SUSPICIOUS'
              ? 'bg-amber-950/90 border-amber-600 text-amber-100'
              : result.status === 'OFFICIAL'
              ? 'bg-emerald-950/90 border-emerald-600 text-emerald-100'
              : 'bg-slate-800 border-slate-700 text-slate-200'
          }`}
        >
          <div className="flex items-start gap-3">
            {result.status === 'SCAM' ? (
              <XCircle className="w-7 h-7 text-red-400 shrink-0 mt-0.5 animate-bounce" />
            ) : result.status === 'SUSPICIOUS' ? (
              <AlertCircle className="w-7 h-7 text-amber-400 shrink-0 mt-0.5" />
            ) : result.status === 'OFFICIAL' ? (
              <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <ShieldAlert className="w-7 h-7 text-slate-400 shrink-0 mt-0.5" />
            )}

            <div className="space-y-2">
              <h3 className="font-bold text-base leading-tight">{result.message}</h3>
              <p className="text-xs leading-relaxed opacity-90">{result.details}</p>
              <div className="pt-2 border-t border-current/20 text-xs font-semibold flex items-center gap-1.5">
                <span>Rekomendasi Tindakan:</span>
                <span className="underline">{result.action}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
