import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, Shield, Globe, Brain,
  ChevronRight, Play, Check, AlertCircle, Clock,
} from 'lucide-react';
import PicketLogo from '../common/PicketLogo';
import '../../landing.css';

const SAMPLE_APPLICANTS = [
  {
    id: 'sarah',
    name: 'Sarah Jenkins',
    role: 'Product Designer',
    status: 'Strong',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    verdict: 'Ready to interview',
    checks: [
      { label: 'Resume', status: 'pass', detail: 'Written naturally with specific past work.' },
      { label: 'Profile', status: 'pass', detail: 'Portfolio and work history match.' },
      { label: 'Quiz', status: 'pass', detail: 'Answered and typed in 52 seconds.' },
    ],
  },
  {
    id: 'aris',
    name: 'Aris Thorne',
    role: 'Product Designer',
    status: 'Flagged',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    verdict: 'Waiting on 1-minute quiz',
    checks: [
      { label: 'Resume', status: 'warn', detail: 'Several phrases look AI-generated.' },
      { label: 'Profile', status: 'pass', detail: 'LinkedIn matches listed roles.' },
      { label: 'Quiz', status: 'warn', detail: 'Email sent, waiting for reply.' },
    ],
  },
  {
    id: 'david',
    name: 'David Kovalenko',
    role: 'Product Designer',
    status: 'Weak',
    badgeClass: 'bg-red-50 text-red-700 border-red-200',
    verdict: 'Likely AI-generated application',
    checks: [
      { label: 'Resume', status: 'fail', detail: 'Matches common AI resume templates.' },
      { label: 'Profile', status: 'fail', detail: 'No matching portfolio or work history found.' },
      { label: 'Quiz', status: 'fail', detail: 'Answer was copy-pasted all at once.' },
    ],
  },
];

const CHECKS = [
  {
    step: '01',
    icon: Shield,
    title: 'Resumes',
    desc: 'Reads uploaded PDFs and flags AI-written templates, buzzword stuffing, and hidden prompt tricks.',
    color: '#db2777',
    bg: 'rgba(219, 39, 119, 0.1)',
  },
  {
    step: '02',
    icon: Globe,
    title: 'Profiles',
    desc: 'Looks up public portfolios, GitHub profiles, and work history to confirm the applicant is real.',
    color: '#2563eb',
    bg: 'rgba(37, 99, 235, 0.1)',
  },
  {
    step: '03',
    icon: Brain,
    title: 'Quizzes',
    desc: 'Emails a short role-specific question and checks typing patterns to catch pasted AI answers.',
    color: '#059669',
    bg: 'rgba(5, 150, 105, 0.1)',
  },
];

const COMPARISON_ROWS = [
  {
    area: 'Screening',
    legacy: 'Basic keyword matching that is easy to game.',
    picket: 'Spots AI-written resumes and fake claims automatically.',
  },
  {
    area: 'Experience',
    legacy: 'Long 3-to-4 hour tests that drive good candidates away.',
    picket: 'Fast for clear matches, with a 1-minute check when needed.',
  },
  {
    area: 'Security',
    legacy: 'Invasive screen recording and browser locks.',
    picket: 'Checks typing speed and copy-pasting without recording screens.',
  },
  {
    area: 'Cost',
    legacy: 'Expensive per-applicant fees and add-ons.',
    picket: 'Free to run with built-in AI models.',
  },
];

const FAQS = [
  {
    q: 'Does Picket record what candidates type?',
    a: 'No. Picket only checks typing speed and copy-pasting during the quick check. Candidate answers stay private.',
  },
  {
    q: 'Do I need my own AI account or API keys?',
    a: 'No. Everything is built in and ready to use right away with no extra setup or usage fees.',
  },
  {
    q: 'How does the typing check spot AI-generated answers?',
    a: 'Applicants using AI tools usually paste answers all at once instead of writing them out. People writing their own answers type naturally, pause to think, and make small edits.',
  },
  {
    q: 'Does Picket work with our current hiring tools?',
    a: 'Yes. Picket can connect with popular hiring platforms like Greenhouse, Lever, and Ashby to screen new resumes automatically.',
  },
];

function ShortlistDemo() {
  const [selectedId, setSelectedId] = useState(SAMPLE_APPLICANTS[0].id);
  const selected = SAMPLE_APPLICANTS.find(a => a.id === selectedId) || SAMPLE_APPLICANTS[0];

  return (
    <div
      data-pk-animate
      data-pk-delay="2"
      className="bg-white border border-neutral-200 rounded-2xl shadow-sm overflow-hidden w-full"
    >
      <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/70">
        <span className="text-xs font-semibold text-neutral-900">Product Designer</span>
        <span className="text-xs text-neutral-500">Click an applicant to inspect</span>
      </div>

      <div className="divide-y divide-neutral-100">
        {SAMPLE_APPLICANTS.map((applicant) => {
          const isSelected = applicant.id === selected.id;
          return (
            <button
              key={applicant.id}
              type="button"
              onClick={() => setSelectedId(applicant.id)}
              aria-pressed={isSelected}
              className={`w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                isSelected ? 'bg-neutral-50' : 'bg-white hover:bg-neutral-50/60'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-700 font-semibold text-xs flex items-center justify-center shrink-0">
                  {applicant.name[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-neutral-900 truncate">{applicant.name}</p>
                  <p className="text-xs text-neutral-500 truncate">{applicant.verdict}</p>
                </div>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border shrink-0 ${applicant.badgeClass}`}>
                {applicant.status}
              </span>
            </button>
          );
        })}
      </div>

      <div className="p-5 bg-neutral-50/70 border-t border-neutral-100 space-y-3">
        <p className="text-xs font-semibold text-neutral-500">
          Why {selected.name} is marked {selected.status.toLowerCase()}:
        </p>
        <div className="space-y-2">
          {selected.checks.map((check) => (
            <div key={check.label} className="flex items-start gap-2.5 text-xs">
              {check.status === 'pass' && <Check size={14} className="text-emerald-600 shrink-0 mt-0.5" />}
              {check.status === 'warn' && <Clock size={14} className="text-amber-600 shrink-0 mt-0.5" />}
              {check.status === 'fail' && <AlertCircle size={14} className="text-red-600 shrink-0 mt-0.5" />}
              <span className="font-semibold text-neutral-900 w-14 shrink-0">{check.label}</span>
              <span className="text-neutral-600">{check.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function useScrollReveal() {
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('pk-visible');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    const elements = containerRef.current?.querySelectorAll('[data-pk-animate], [data-pk-scale]');
    elements?.forEach((el) => observer.observe(el));

    return () => elements?.forEach((el) => observer.unobserve(el));
  }, []);

  return containerRef;
}

export default function LandingPage({ onStartHiring, onLogin, onDocs, onHowItWorks, onAIAgents, onFeatures, onDemo, onLegal }) {
  const containerRef = useScrollReveal();
  const [scrollY, setScrollY] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const [typedText, setTypedText] = useState('');
  const [telemetry, setTelemetry] = useState({
    keystrokes: 0,
    pasteCount: 0,
    latencyList: [],
    avgLatency: 0,
    status: 'idle',
  });
  const lastKeyTimeRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTrySandbox = () => {
    const textarea = document.getElementById('live-sandbox-textarea');
    if (textarea) {
      textarea.scrollIntoView({ behavior: 'smooth', block: 'center' });
      textarea.focus();
    }
  };

  const handleSandboxChange = (e) => {
    const val = e.target.value;
    const isPaste = Math.abs(val.length - typedText.length) > 4 && val.length > 0;

    if (isPaste) {
      setTelemetry(prev => ({
        ...prev,
        pasteCount: prev.pasteCount + 1,
        latencyList: [...prev.latencyList, -1].slice(-20),
        status: 'pasted',
      }));
    } else if (val.length > 0) {
      const now = Date.now();
      const latency = lastKeyTimeRef.current ? now - lastKeyTimeRef.current : 0;
      lastKeyTimeRef.current = now;

      setTelemetry(prev => {
        const nextList = [...prev.latencyList, latency].filter(l => l > 0).slice(-20);
        const avg = nextList.length ? nextList.reduce((a, b) => a + b, 0) / nextList.length : 0;
        return {
          ...prev,
          keystrokes: prev.keystrokes + 1,
          latencyList: nextList,
          avgLatency: Math.round(avg),
          status: 'typing',
        };
      });
    } else {
      setTelemetry(prev => ({ ...prev, status: 'idle' }));
    }
    setTypedText(val);
  };

  const handleSandboxReset = () => {
    setTypedText('');
    setTelemetry({ keystrokes: 0, pasteCount: 0, latencyList: [], avgLatency: 0, status: 'idle' });
    lastKeyTimeRef.current = null;
  };

  return (
    <div ref={containerRef} className="min-h-screen overflow-x-hidden selection:bg-[var(--picket-glow)] selection:text-[var(--picket-cyan)] bg-white text-neutral-900 relative" style={{ fontFamily: 'var(--font-sans)' }}>

      <div className="fixed inset-0 pointer-events-none opacity-40 z-0" style={{ backgroundImage: 'radial-gradient(#d4d4d4 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="fixed inset-0 pointer-events-none z-0" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(38,198,218,0.15) 0%, transparent 80%)' }} />

      <nav className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 md:px-6 transition-all duration-300">
        <div
          className="flex items-center justify-between w-full max-w-[1100px] px-4 h-14 rounded-2xl border transition-all duration-300 shadow-lg shadow-black/5"
          style={{
            background: scrollY > 10 ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 255, 255, 0.45)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderColor: scrollY > 10 ? 'rgba(0, 0, 0, 0.08)' : 'rgba(0, 0, 0, 0.04)',
          }}
        >
          <PicketLogo size={28} showWordmark light />

          <div className="hidden md:flex items-center gap-1">
            {[
              { label: 'Guide', onClick: onHowItWorks },
              { label: 'Checks', onClick: onAIAgents },
              { label: 'Features', onClick: onFeatures },
              { label: 'Docs', onClick: onDocs },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.onClick}
                className="text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 text-[13px] font-medium px-3 py-1.5 rounded-lg transition-colors duration-200 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button onClick={onLogin} className="text-[13px] font-medium text-neutral-600 hover:text-neutral-900 transition-colors px-3 py-1.5 rounded-lg hover:bg-neutral-100">
              Log in
            </button>
            <button
              onClick={onStartHiring}
              className="group flex items-center gap-1.5 bg-neutral-900 hover:bg-black text-white px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 shadow-md"
            >
              Start Hiring
              <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5 duration-200" />
            </button>
          </div>
        </div>
      </nav>

      {/* Screen 1: Hero + Live Typing Check */}
      <section className="min-h-screen flex flex-col justify-center pt-24 pb-12 px-6 text-center relative z-10">
        <div className="max-w-[1100px] mx-auto w-full">
          <h1
            data-pk-animate
            data-pk-delay="1"
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 max-w-3xl mx-auto leading-[1.02]"
            style={{ letterSpacing: '-2.2px' }}
          >
            Hire <span className="gradient-text">Real Skills</span>,<br /> Not AI Resumes.
          </h1>

          <p
            data-pk-animate
            data-pk-delay="2"
            className="mt-4 text-base md:text-lg text-neutral-600 max-w-xl mx-auto leading-relaxed"
          >
            Stop wasting interviews on AI-faked applications. Picket checks resumes, verifies online profiles, and confirms applicants actually know their work.
          </p>

          <div data-pk-animate data-pk-delay="3" className="flex flex-col sm:flex-row justify-center items-center gap-3 mt-7">
            <button
              onClick={onStartHiring}
              className="w-full sm:w-auto bg-neutral-900 hover:bg-black text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-md"
            >
              Start Hiring Free
            </button>
            <button
              onClick={onDemo}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/80 backdrop-blur-md text-neutral-800 hover:text-neutral-900 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 border border-neutral-200 shadow-sm hover:border-neutral-300 hover:bg-white cursor-pointer"
            >
              <Play size={14} className="fill-current" />
              Watch Demo
            </button>
          </div>

          <p data-pk-animate data-pk-delay="4" className="mt-4 text-[12px] text-neutral-600 font-medium tracking-wide">
            Easy setup · Ready in 2 minutes · Free to start
          </p>

          <div
            data-pk-animate
            data-pk-delay="4"
            className="mt-8 max-w-xl mx-auto rounded-xl p-5 border text-left bg-white/75 backdrop-blur-md"
            style={{ borderColor: 'var(--border-color)', boxShadow: 'var(--sh-card)' }}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Typing
              </span>
              {(typedText.length > 0 || telemetry.pasteCount > 0) && (
                <button
                  onClick={handleSandboxReset}
                  className="text-[10px] font-semibold hover:text-[var(--text-primary)] bg-transparent border-none cursor-pointer"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Reset
                </button>
              )}
            </div>

            <p className="text-[12px] mb-2.5" style={{ color: 'var(--text-body)' }}>
              Type or paste text below to see how Picket spots copy-pasting:
            </p>

            <textarea
              id="live-sandbox-textarea"
              value={typedText}
              onChange={handleSandboxChange}
              placeholder="Start typing or paste text here..."
              rows={2}
              style={{
                width: '100%',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                boxShadow: 'var(--sh-ring)',
                border: 'none',
                outline: 'none',
                borderRadius: '6px',
                padding: '8px 12px',
                fontSize: '13px',
                fontFamily: 'var(--font-mono)',
              }}
            />

            <div className="grid grid-cols-3 gap-2.5 mt-3 text-[10px] font-mono">
              <div className="bg-neutral-50 p-2 rounded border border-neutral-100 flex flex-col">
                <span className="text-neutral-400 uppercase tracking-widest text-[8px] font-bold">KEYSTROKES</span>
                <span className="font-extrabold text-neutral-900 text-xs mt-0.5">{telemetry.keystrokes}</span>
              </div>
              <div className="bg-neutral-50 p-2 rounded border border-neutral-100 flex flex-col">
                <span className="text-neutral-400 uppercase tracking-widest text-[8px] font-bold">PASTES</span>
                <span className={`font-extrabold text-xs mt-0.5 ${telemetry.pasteCount > 0 ? 'text-red-600' : 'text-neutral-900'}`}>
                  {telemetry.pasteCount}
                </span>
              </div>
              <div className="bg-neutral-50 p-2 rounded border border-neutral-100 flex flex-col">
                <span className="text-neutral-400 uppercase tracking-widest text-[8px] font-bold">SPEED</span>
                <span className="font-extrabold text-neutral-900 text-xs mt-0.5">{telemetry.avgLatency ? `${telemetry.avgLatency}ms` : '-'}</span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between pt-2.5 border-t border-neutral-100">
              <span className="text-[9px] text-neutral-400 font-mono">RESULT</span>
              {telemetry.status === 'idle' && (
                <span className="text-[10px] font-bold text-neutral-500 font-mono">WAITING FOR INPUT...</span>
              )}
              {telemetry.status === 'typing' && (
                <span className="text-[10px] font-bold text-emerald-600 font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> TYPED NATURALLY
                </span>
              )}
              {telemetry.status === 'pasted' && (
                <span className="text-[10px] font-bold text-red-600 font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" /> COPY-PASTE DETECTED
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Screen 2: How It Works (3 Checks) */}
      <section id="how-it-works" className="min-h-[75vh] flex flex-col justify-center py-16 px-6 bg-white/40 backdrop-blur-md border-y border-neutral-200 relative z-10 scroll-mt-20">
        <div className="max-w-[1100px] mx-auto w-full">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold text-[var(--picket-blue)] uppercase tracking-wider">HOW IT WORKS</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-neutral-900 mt-3">
              Three automatic checks.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CHECKS.map((item, i) => (
              <div
                key={item.title}
                data-pk-animate
                data-pk-delay={i + 1}
                className="bg-white p-6 rounded-xl border border-neutral-200 flex flex-col justify-between pk-card-hover"
                style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}
              >
                <div>
                  <div className="flex justify-between items-center mb-5">
                    <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider" style={{ background: item.bg, color: item.color }}>
                      {item.step}
                    </span>
                    <item.icon className="pk-agent-icon" size={20} style={{ color: item.color }} />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-neutral-900 mb-2">{item.title}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screen 3: Interactive Shortlist Example */}
      <section className="min-h-[80vh] flex flex-col justify-center py-16 px-6 max-w-[1040px] mx-auto relative z-10 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div data-pk-animate className="text-left lg:col-span-5">
            <span className="text-xs font-mono font-bold text-[var(--picket-blue)] uppercase tracking-wider">SHORTLIST</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 mt-3 mb-4">
              See who is ready to interview.
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed mb-6">
              Click any applicant on the right to see how Picket explains each result in plain English.
            </p>
            <ul className="space-y-3 mb-7">
              {[
                'Clear Strong, Flagged, or Weak labels',
                'Simple reasons behind every result',
                'No technical setup or scoring rules needed',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-xs font-medium text-neutral-700">
                  <Check size={14} className="text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={handleTrySandbox}
              className="flex items-center gap-1 bg-white hover:bg-neutral-50 text-neutral-900 font-semibold px-4 py-2.5 rounded-lg text-xs border border-neutral-200 shadow-sm transition-all cursor-pointer"
            >
              Try Typing Check <ChevronRight size={14} />
            </button>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <ShortlistDemo />
          </div>
        </div>
      </section>

      {/* Screen 4: Comparison Table */}
      <section id="features" className="min-h-[75vh] flex flex-col justify-center py-16 px-6 border-t border-neutral-100 bg-neutral-50/50 relative z-10 scroll-mt-20">
        <div className="max-w-[960px] mx-auto w-full space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-[10px] font-mono font-bold text-cyan-600 bg-cyan-50 px-2.5 py-1 rounded-full uppercase tracking-widest">
              Why Picket
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 mt-4" style={{ letterSpacing: '-0.8px' }}>
              Picket vs. Traditional Screening
            </h2>
            <p className="text-xs text-neutral-500 mt-2 leading-relaxed font-medium">
              Faster and fairer than keyword filters and long take-home tests.
            </p>
          </div>

          <div className="border border-neutral-200/85 rounded-2xl bg-white overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200 font-mono text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
                    <th className="p-4 w-[28%]">Area</th>
                    <th className="p-4 w-[36%] border-l border-neutral-100">Traditional Tools</th>
                    <th className="p-4 w-[36%] border-l border-neutral-150 bg-cyan-50/20 text-cyan-950">Picket</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 font-medium text-neutral-600">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.area}>
                      <td className="p-4 font-bold text-neutral-900">{row.area}</td>
                      <td className="p-4 border-l border-neutral-100">{row.legacy}</td>
                      <td className="p-4 border-l border-neutral-150 bg-cyan-50/10 text-neutral-800">{row.picket}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Screen 5: FAQ */}
      <section className="min-h-[70vh] flex flex-col justify-center py-16 px-6 border-t border-neutral-100 bg-white relative z-10">
        <div className="max-w-[760px] mx-auto w-full space-y-8">
          <div className="text-center">
            <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
              FAQ
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 mt-3" style={{ letterSpacing: '-0.8px' }}>
              Common Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="border border-neutral-200 rounded-2xl overflow-hidden transition-all duration-200 bg-neutral-50/20 hover:bg-neutral-50/50"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center p-5 text-left text-xs font-bold text-neutral-900 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span className={`text-[9px] transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  </button>
                  <div
                    className="transition-all duration-300 ease-in-out overflow-hidden"
                    style={{ maxHeight: isOpen ? '240px' : '0px', opacity: isOpen ? 1 : 0 }}
                  >
                    <p className="px-5 pb-5 text-xs text-neutral-600 leading-relaxed font-medium">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Screen 6: Final CTA */}
      <section className="py-20 px-6 text-center relative border-t border-neutral-200 bg-white/50 backdrop-blur-md z-10" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(38,198,218,0.06) 0%, transparent 60%)' }}>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-tight mb-4">
          Stop screening AI spam.<br />Start hiring real talent.
        </h2>
        <p className="text-sm text-neutral-600 max-w-[420px] mx-auto mb-8 leading-relaxed">
          Screen your first job opening and spot AI-written applications in under a minute.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3.5 max-w-sm mx-auto">
          <button onClick={onStartHiring} className="w-full sm:w-auto bg-neutral-900 hover:bg-black text-white px-6 py-3 rounded-lg text-sm font-semibold transition-all shadow-md">
            Start Hiring Free
          </button>
          <button onClick={() => onDocs('welcome')} className="w-full sm:w-auto bg-white text-neutral-800 border border-neutral-200 hover:border-neutral-300 hover:text-neutral-900 px-6 py-3 rounded-lg text-sm font-semibold shadow-sm transition-all hover:bg-neutral-50 cursor-pointer">
            Read Docs
          </button>
        </div>
      </section>

      <footer className="py-12 border-t border-neutral-200 bg-white relative z-10 px-6">
        <div className="max-w-[1100px] mx-auto grid grid-cols-2 md:grid-cols-5 gap-10 text-left">
          <div className="col-span-2">
            <PicketLogo size={24} showWordmark light className="mb-4" />
            <p className="text-xs text-neutral-600 leading-relaxed max-w-[220px]">
              Simple candidate screening to help teams hire real people faster.
            </p>
          </div>
          <div>
            <h4 className="text-[11px] font-mono font-bold text-neutral-500 uppercase tracking-widest mb-4">Product</h4>
            <ul className="space-y-2.5 text-xs font-medium text-neutral-600">
              <li onClick={() => onDocs('workspaces')} className="hover:text-neutral-900 cursor-pointer transition-colors">Projects</li>
              <li onClick={() => onDocs('screening')} className="hover:text-neutral-900 cursor-pointer transition-colors">Candidates</li>
              <li onClick={() => onDocs('statuses')} className="hover:text-neutral-900 cursor-pointer transition-colors">Analytics</li>
              <li onClick={() => onDocs('pow')} className="hover:text-neutral-900 cursor-pointer transition-colors">Quizzes</li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-mono font-bold text-neutral-500 uppercase tracking-widest mb-4">Resources</h4>
            <ul className="space-y-2.5 text-xs font-medium text-neutral-600">
              <li onClick={() => onDocs('welcome')} className="hover:text-neutral-900 cursor-pointer transition-colors">Docs</li>
              <li onClick={onHowItWorks} className="hover:text-neutral-900 cursor-pointer transition-colors">Guide</li>
              <li onClick={onDemo} className="hover:text-neutral-900 cursor-pointer transition-colors">Demo</li>
              <li>
                <a
                  href="https://github.com/guesswhozayn/picket"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-900 transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-mono font-bold text-neutral-500 uppercase tracking-widest mb-4">Legal</h4>
            <ul className="space-y-2.5 text-xs font-medium text-neutral-600">
              <li onClick={() => onLegal('privacy')} className="hover:text-neutral-900 cursor-pointer transition-colors">Privacy</li>
              <li onClick={() => onLegal('terms')} className="hover:text-neutral-900 cursor-pointer transition-colors">Terms</li>
              <li onClick={() => onLegal('security')} className="hover:text-neutral-900 cursor-pointer transition-colors">Security</li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1100px] mx-auto mt-12 pt-6 border-t border-neutral-100 flex justify-between items-center text-[10px] text-neutral-500 font-mono">
          <span>© 2026 Picket Inc. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
