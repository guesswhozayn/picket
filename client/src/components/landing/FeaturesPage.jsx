import React from 'react';
import {
  ArrowLeft, LayoutDashboard, Settings, Activity, Users, Download, Mail, Star
} from 'lucide-react';
import PicketLogo from '../common/PicketLogo';

export default function FeaturesPage({ onBack }) {
  const features = [
    {
      title: 'Workspaces',
      icon: LayoutDashboard,
      desc: 'Keep each open role in its own workspace with location, team, and hiring goals.'
    },
    {
      title: 'Live',
      icon: Activity,
      desc: 'See applicant scores and statuses update on screen the moment screening finishes.'
    },
    {
      title: 'Built-in',
      icon: Settings,
      desc: 'Works out of the box with no extra accounts, API keys, or usage fees.'
    },
    {
      title: 'Summaries',
      icon: Users,
      desc: 'Click any applicant to see their resume, screening notes, and check results in one place.'
    },
    {
      title: 'Exports',
      icon: Download,
      desc: 'Download your candidate list whenever you need to share updates with your team.'
    },
    {
      title: 'Emails',
      icon: Mail,
      desc: 'Picket automatically emails a short check to applicants so you spend less time sorting.'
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
              Features
            </span>
          </div>
        </div>
        <button onClick={onBack} className="text-xs font-semibold text-neutral-600 hover:text-neutral-900 transition-colors">
          Exit to Home
        </button>
      </header>

      <main className="flex-1 max-w-[1000px] mx-auto w-full px-6 py-16">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold text-[#0068d6] uppercase tracking-wider">Features</span>
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 mt-2 mb-4 leading-none">
            Everything You Need to Hire Better
          </h1>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Simple tools to spot fake resumes, verify applicants, and focus on real talent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-neutral-200 flex gap-4 hover:shadow-md transition-all duration-200"
              >
                <span className="w-10 h-10 rounded-lg bg-neutral-50 border border-neutral-150 flex items-center justify-center shrink-0 text-blue-600">
                  <Icon size={20} />
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-neutral-900">{feature.title}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-neutral-50 p-6 md:p-8 rounded-2xl border border-neutral-250 flex flex-col md:flex-row items-center gap-6">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
            <Star size={24} className="fill-current" />
          </div>
          <div className="space-y-1 flex-1 text-center md:text-left">
            <h3 className="text-sm font-bold text-neutral-900">Need Team Integrations?</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Connect Picket with Greenhouse, Lever, or Workday to screen new applicants automatically.
            </p>
          </div>
          <button
            onClick={onBack}
            className="bg-neutral-900 hover:bg-black text-white px-4 py-2.5 rounded-lg text-xs font-semibold shadow-sm transition-all whitespace-nowrap"
          >
            Start Screening
          </button>
        </div>
      </main>
    </div>
  );
}
