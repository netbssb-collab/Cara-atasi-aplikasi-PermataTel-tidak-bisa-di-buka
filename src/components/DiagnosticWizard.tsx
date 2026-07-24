import React, { useState } from 'react';
import { DIAGNOSTIC_QUESTIONS, DIAGNOSTIC_RESULTS } from '../data/diagnosticData';
import { DiagnosticResult } from '../types';
import { Stethoscope, ArrowRight, RotateCcw, AlertTriangle, CheckCircle, Smartphone, Settings, Wrench } from 'lucide-react';

export const DiagnosticWizard: React.FC = () => {
  const [currentQuestionId, setCurrentQuestionId] = useState<string>('q1');
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [history, setHistory] = useState<string[]>(['q1']);

  const currentQuestion = DIAGNOSTIC_QUESTIONS[currentQuestionId];

  const handleSelectOption = (nextQuestionId?: string, resultId?: string) => {
    if (resultId && DIAGNOSTIC_RESULTS[resultId]) {
      setResult(DIAGNOSTIC_RESULTS[resultId]);
    } else if (nextQuestionId && DIAGNOSTIC_QUESTIONS[nextQuestionId]) {
      setHistory((prev) => [...prev, nextQuestionId]);
      setCurrentQuestionId(nextQuestionId);
    }
  };

  const handleReset = () => {
    setCurrentQuestionId('q1');
    setResult(null);
    setHistory(['q1']);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl mb-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Panduan Diagnostik Interaktif PermataMobile X</h2>
            <p className="text-xs text-slate-400">Jawab pertanyaan singkat untuk menemukan solusi kendala aplikasi Anda.</p>
          </div>
        </div>

        {(result || history.length > 1) && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-lg transition-colors border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Mulai Ulang</span>
          </button>
        )}
      </div>

      {!result && currentQuestion && (
        <div className="space-y-6">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider block mb-1">
              Langkah {history.length} dari Diagnostik
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-1">{currentQuestion.title}</h3>
            <p className="text-xs text-slate-400">{currentQuestion.description}</p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {currentQuestion.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectOption(opt.nextQuestionId, opt.resultId)}
                className="w-full text-left p-4 bg-slate-800/80 hover:bg-slate-800 hover:border-blue-500/50 border border-slate-700/80 rounded-xl text-slate-200 text-sm font-medium transition-all flex items-center justify-between group"
              >
                <span>{opt.label}</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all shrink-0 ml-3" />
              </button>
            ))}
          </div>
        </div>
      )}

      {result && (
        <div className="space-y-6">
          <div className={`p-5 rounded-xl border ${
            result.severity === 'high'
              ? 'bg-red-950/40 border-red-800/80'
              : result.severity === 'medium'
              ? 'bg-amber-950/40 border-amber-800/80'
              : 'bg-blue-950/40 border-blue-800/80'
          }`}>
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg shrink-0 ${
                result.severity === 'high'
                  ? 'bg-red-600 text-white'
                  : result.severity === 'medium'
                  ? 'bg-amber-600 text-white'
                  : 'bg-blue-600 text-white'
              }`}>
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider opacity-75 text-slate-300">
                  Akar Penyebab Ditemukan
                </span>
                <h3 className="text-lg font-bold text-slate-100">{result.title}</h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{result.cause}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800">
            <h4 className="text-sm font-bold text-slate-100 flex items-center gap-2 mb-4">
              <Wrench className="w-4 h-4 text-blue-400" />
              <span>Langkah-Langkah Perbaikan (Solusi)</span>
            </h4>

            <ol className="space-y-3">
              {result.steps.map((step, sIdx) => (
                <li key={sIdx} className="flex items-start gap-3 text-xs text-slate-300 leading-relaxed">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-900/60 text-blue-300 font-bold text-[11px] shrink-0 mt-0.5 border border-blue-700/50">
                    {sIdx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            {result.androidSteps && (
              <div className="mt-4 pt-4 border-t border-slate-800">
                <span className="text-xs font-bold text-amber-400 block mb-2">Pintas Navigasi Android:</span>
                <div className="bg-slate-900 p-3 rounded-lg text-xs font-mono text-slate-300 border border-slate-800">
                  {result.androidSteps.map((aStep, aIdx) => (
                    <div key={aIdx} className="mb-1 last:mb-0">✓ {aStep}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-emerald-950/40 border border-emerald-800/80 p-4 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-emerald-200">
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Masih mengalami kendala setelah mengikuti petunjuk?</span>
            </div>
            <a
              href="tel:1500111"
              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors shrink-0"
            >
              Hubungi PermataTel 1500111
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
