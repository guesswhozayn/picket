import React from 'react';
import {
  ArrowLeft, UploadCloud, Cpu, Mail, Zap, Shield, Info
} from 'lucide-react';
import PicketLogo from '../common/PicketLogo';

export default function HowItWorksPage({ onBack }) {
  const steps = [
    {
      title: 'Upload',
      icon: UploadCloud,
      color: '#0068d6',
      bg: '#ebf5ff',
      desc: 'Upload one resume or a whole batch in PDF format. Picket reads the text right away.',
      detail: 'Also checks for hidden text tricks meant to fool automated screeners.'
    },
    {
      title: 'Queue',
      icon: Zap,
      color: '#a81d78',
      bg: '#fef0f9',
      desc: 'Resumes are checked automatically in the background so your dashboard stays fast.',
      detail: 'Handles busy hiring seasons without slowing your team down.'
    },
    {
      title: 'Checks',
      icon: Cpu,
      color: '#1a7f4b',
      bg: '#f0faf5',
      desc: 'Picket checks writing style for AI patterns, looks up public profiles, and prepares a short question.',
      detail: 'Runs all checks at once and saves clear notes for your team.'
    },
    {
      title: 'Results',
      icon: Shield,
      color: '#d66800',
      bg: '#fff7eb',
      desc: 'Each applicant gets a simple status so you know who to interview first.',
      detail: 'Labels like Strong, Flagged, and Weak make sorting easy.'
    },
    {
      title: 'Verify',
      icon: Mail,
      color: '#c53030',
      bg: '#fff5f4',
      desc: 'Qualified applicants get a link to a short question. Picket checks that they typed their own answer.',
      detail: 'Catches copy-pasted AI answers. Genuine applicants finish in under two minutes.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col" style={{ fontFamily: 'var(--font-sans)' }}>

      <header className="h-16 shrink-0 flex items-center justify-between px-6 border-b border-neutral-100 sticky top-0 bg-white/90 backdrop-blur-md z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-50 text-neutral-600 hover:text-neutral-900 transition-colors"
            aria-label="Back to home"
          >
            <ArrowLeft size={16} />
          </button>
          <div onClick={onBack} className="flex items-center gap-2 cursor-pointer">
            <PicketLogo size={22} showWordmark light />
            <span className="text-xs bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider text-[9px]">
              Workflow
            </span>
          </div>
        </div>
        <button onClick={onBack} className="text-xs font-semibold text-neutral-600 hover:text-neutral-900 transition-colors">
          Exit to Home
        </button>
      </header>

      <main className="flex-1 max-w-[900px] mx-auto w-full px-6 py-16">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider">How It Works</span>
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 mt-2 mb-4 leading-none">
            How Picket Screens Candidates
          </h1>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Every resume goes through five quick, automatic steps.
          </p>
        </div>

        <div className="relative border-l border-neutral-100 ml-4 md:ml-6 space-y-12 pb-12">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative pl-8 md:pl-12">

                <div
                  className="absolute -left-[18px] top-0.5 w-9 h-9 rounded-full border border-white flex items-center justify-center shadow-sm"
                  style={{ backgroundColor: step.bg, color: step.color }}
                >
                  <Icon size={16} />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider" style={{ color: step.color }}>
                      Step 0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-neutral-900">{step.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed max-w-2xl">{step.desc}</p>

                  <div className="bg-neutral-50 p-3 rounded-lg border border-neutral-100 max-w-2xl mt-3 flex gap-2">
                    <Info size={14} className="text-neutral-400 shrink-0 mt-0.5" />
                    <span className="text-xs text-neutral-500 leading-relaxed">{step.detail}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 p-8 rounded-2xl border border-neutral-200 bg-neutral-50 text-center space-y-4">
          <h2 className="text-xl font-bold text-neutral-900">Ready to start hiring?</h2>
          <p className="text-xs text-neutral-600 max-w-md mx-auto">
            Configure your first job opening, upload resume drafts, and watch the verification dashboard sort signals in real time.
          </p>
          <div className="pt-2">
            <button
              onClick={onBack}
              className="bg-neutral-900 hover:bg-black text-white px-5 py-2.5 rounded-lg text-xs font-semibold shadow-sm transition-all"
            >
              Back to Homepage
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
