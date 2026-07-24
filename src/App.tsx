import React, { useState } from 'react';
import { TabType } from './types';
import { ScamAlertBanner } from './components/ScamAlertBanner';
import { ContactVerifier } from './components/ContactVerifier';
import { DiagnosticWizard } from './components/DiagnosticWizard';
import { TroubleshootingGuides } from './components/TroubleshootingGuides';
import { OfficialDirectory } from './components/OfficialDirectory';
import { AiAssistant } from './components/AiAssistant';
import {
  ShieldAlert,
  Stethoscope,
  Wrench,
  PhoneCall,
  Bot,
  Search,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  AlertTriangle,
  Lock
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('verifier');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Top Warning Announcement Bar */}
      <div className="bg-gradient-to-r from-red-900 via-red-950 to-slate-900 border-b border-red-800/60 px-4 py-2.5 text-xs text-red-200">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-red-600 text-white font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider animate-pulse">
              <AlertTriangle className="w-3 h-3" /> WASPADA SCAM
            </span>
            <span>
              Nomor WA <strong className="text-yellow-300 font-mono bg-red-950/80 px-1.5 py-0.5 rounded">+6283150537117</strong> BUKAN Call Center PermataTel!
            </span>
          </div>

          <a
            href="tel:1500111"
            className="inline-flex items-center gap-1.5 font-bold text-white bg-red-600 hover:bg-red-500 px-3 py-1 rounded-lg transition-colors shrink-0 text-[11px]"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Call Center Resmi: 1500111</span>
          </a>
        </div>
      </div>

      {/* Main Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-blue-900/40">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-white">PermataMobile X</h1>
                <span className="text-[10px] font-bold bg-blue-950 text-blue-300 border border-blue-700/60 px-2 py-0.5 rounded-full uppercase">
                  Pusat Bantuan & Keamanan
                </span>
              </div>
              <p className="text-xs text-slate-400">Solusi Mobile Banking Tidak Bisa Dibuka & Proteksi Penipuan</p>
            </div>
          </div>

          {/* Quick Contact Badge */}
          <div className="flex items-center gap-3 text-xs bg-slate-950/80 border border-slate-800 p-2 rounded-xl">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="text-right">
              <div className="text-slate-400 text-[10px]">PermataTel 24/7</div>
              <div className="font-extrabold text-emerald-400 font-mono">1500111</div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero / Main Body */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Prominent Scam Alert Card */}
        <ScamAlertBanner />

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto gap-2 p-1.5 bg-slate-900/90 border border-slate-800 rounded-2xl mb-8 no-scrollbar">
          <button
            onClick={() => setActiveTab('verifier')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
              activeTab === 'verifier'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Cek Nomor WA / Scam</span>
          </button>

          <button
            onClick={() => setActiveTab('diagnostic')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
              activeTab === 'diagnostic'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            <span>Diagnostik Interaktif</span>
          </button>

          <button
            onClick={() => setActiveTab('solutions')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
              activeTab === 'solutions'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Katalog Solusi Masalah</span>
          </button>

          <button
            onClick={() => setActiveTab('directory')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
              activeTab === 'directory'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            <span>Kontak Resmi Bank</span>
          </button>

          <button
            onClick={() => setActiveTab('ai-chat')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
              activeTab === 'ai-chat'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Bot className="w-4 h-4 text-indigo-300" />
            <span>Tanya Asisten AI</span>
          </button>
        </div>

        {/* Tab Content Rendering */}
        {activeTab === 'verifier' && (
          <div className="space-y-6">
            <ContactVerifier />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DiagnosticWizard />
              <TroubleshootingGuides />
            </div>
          </div>
        )}

        {activeTab === 'diagnostic' && <DiagnosticWizard />}
        {activeTab === 'solutions' && <TroubleshootingGuides />}
        {activeTab === 'directory' && <OfficialDirectory />}
        {activeTab === 'ai-chat' && <AiAssistant />}

        {/* Safety Guidelines Bottom Card */}
        <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 mt-12">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-3">
            <Lock className="w-4 h-4 text-emerald-400" />
            <span>Tips Utama Keamanan Transaksi Finansial PermataBank</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-400">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="font-bold text-slate-200 block mb-1">1. Rahasiakan OTP & PIN</span>
              <p className="leading-relaxed">Jangan pernah memberikan Kode OTP (SMS), PIN, atau Password kepada siapapun, termasuk pihak yang mengaku petugas bank.</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="font-bold text-slate-200 block mb-1">2. Waspadai Nomor HP Biasa</span>
              <p className="leading-relaxed">Bank Permata TIDAK PERNAH melayani aduan gangguan dari nomor HP pribadi (+62831...) atau WhatsApp tanpa centang terverifikasi.</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <span className="font-bold text-slate-200 block mb-1">3. Unduh Aplikasi Resmi</span>
              <p className="leading-relaxed">Pastikan Anda mengunduh PermataMobile X HANYA dari Google Play Store atau Apple App Store resmi.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 mt-16 py-8 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 space-y-2">
          <p>PermataMobile X Diagnostic & Security Assistant Portal</p>
          <p className="text-[11px] text-slate-600">
            Layanan Pelanggan Resmi PermataTel: <strong className="text-slate-400 font-mono">1500111</strong> | Website: <a href="https://www.permatabank.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-300">www.permatabank.com</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
