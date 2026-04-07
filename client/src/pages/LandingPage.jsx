import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  FileText,
  Github,
  ShieldCheck,
  Sparkles,
  WandSparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { loginUrl } from '../api/devinsight';
import GlassCard from '../components/ui/GlassCard';

const highlights = [
  { icon: BrainCircuit, title: 'AI profile intelligence', text: 'Groq-powered feedback on strengths, gaps, and growth opportunities.' },
  { icon: Code2, title: 'Repository analysis', text: 'Understand stars, forks, languages, and project quality at a glance.' },
  { icon: FileText, title: 'README generation', text: 'Generate a polished README with contact and project positioning.' },
  { icon: ShieldCheck, title: 'Recruiter mode', text: 'Present a simplified, hireability-focused profile view.' },
];

const quickStats = [
  ['Insight speed', '< 30 sec'],
  ['Actionable suggestions', '10+'],
  ['Profile signals tracked', '40+'],
];

const workflow = [
  {
    title: 'Connect your GitHub',
    text: 'Authenticate once to sync profile, repositories, languages, and activity.',
  },
  {
    title: 'Analyze instantly',
    text: 'Get AI summaries, skill gaps, profile scoring, and project-level guidance.',
  },
  {
    title: 'Ship improvements',
    text: 'Apply recommendations, generate README content, and prepare recruiter-ready outputs.',
  },
];

const outcomes = [
  'Know which repositories to improve first for impact.',
  'Translate raw GitHub activity into hiring signals.',
  'Use guided prompts to improve profile storytelling.',
  'Generate deliverables fast: README drafts and AI insights.',
];

export default function LandingPage() {
  const [showScrollCta, setShowScrollCta] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setShowScrollCta(window.scrollY > 260);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function staggerDelay(index, base = 0.08) {
    return { animationDelay: `${index * base}s` };
  }

  return (
    <div className="relative overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="pt-2">
            <div style={staggerDelay(0)} className="fade-in mb-5 inline-flex items-center gap-2 rounded-full border border-sky-300/60 bg-sky-100/50 px-4 py-2 text-sm font-medium text-sky-700">
              <Sparkles size={16} /> Built for hackathon-grade GitHub analysis
            </div>

            <h1 style={staggerDelay(1)} className="fade-in font-display text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              Turn a GitHub profile into a career-grade insight engine.
            </h1>

            <p style={staggerDelay(2)} className="fade-in mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              DevInsight transforms your raw GitHub activity into clear hiring signals, improvement plans, and polished outputs for recruiters and engineering teams.
            </p>

            <div style={staggerDelay(3)} className="fade-in mt-8 flex flex-wrap gap-3">
              <a className="button-primary transition duration-500 ease-out hover:-translate-y-1 hover:shadow-xl" href={loginUrl()}>
                Connect GitHub <ArrowRight size={18} />
              </a>
              <Link className="button-secondary transition duration-500 ease-out hover:-translate-y-1 hover:shadow-md" to="/dashboard">
                Preview dashboard
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {quickStats.map(([label, value], index) => (
                <div key={label} style={staggerDelay(index + 4)} className="surface-panel fade-in px-4 py-3 transition duration-500 ease-out hover:-translate-y-1 hover:shadow-md">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">{label}</p>
                  <p className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ['Groq AI', 'mixtral-8x7b-32768 / llama3-70b-8192'],
                ['GitHub API', 'Profiles, repos, languages, activity'],
                ['Visual stack', 'Tailwind, Recharts, React Router'],
              ].map(([label, value], index) => (
                <GlassCard key={label} className="fade-in p-4 transition duration-500 ease-out hover:-translate-y-1 hover:shadow-lg" style={staggerDelay(index + 7)}>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-700">{label}</p>
                  <p className="mt-2 text-sm font-medium text-slate-900">{value}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          <div style={staggerDelay(3)} className="fade-in grid gap-4 lg:sticky lg:top-24">
            <GlassCard className="relative overflow-hidden p-0 shadow-lg transition duration-500 ease-out hover:-translate-y-1 hover:shadow-xl">
              <div className="bg-gradient-to-br from-sky-200/35 via-orange-100/40 to-emerald-100/20 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-700">Live snapshot</p>
                <h2 className="mt-3 font-display text-3xl font-bold text-slate-900">Intelligence dashboard</h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-slate-700">
                  Score repositories, infer skill coverage, and generate focused AI guidance for engineers, recruiters, and portfolio owners.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-sky-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-700">Profile score</span>
                  <span className="rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-700">Role suggestions</span>
                  <span className="rounded-full border border-orange-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-700">Repo priorities</span>
                </div>
              </div>
              <div className="grid gap-3 p-6 sm:grid-cols-2">
                {highlights.map(({ icon: Icon, title, text }, index) => (
                  <div key={title} style={staggerDelay(index, 0.06)} className="fade-in rounded-3xl border border-blue-200 bg-blue-50/60 p-4 transition duration-500 ease-out hover:-translate-y-1 hover:shadow-md">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                      <Icon size={18} />
                    </div>
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{text}</p>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-5 transition duration-500 ease-out hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-3 flex items-center gap-2 text-slate-900">
                <WandSparkles size={18} className="text-violet-600" />
                <p className="font-semibold">Best for</p>
              </div>
              <div className="grid gap-2 text-sm text-slate-700">
                <p className="rounded-xl border border-blue-200 bg-blue-50/50 px-3 py-2">Students building a job-ready GitHub</p>
                <p className="rounded-xl border border-blue-200 bg-blue-50/50 px-3 py-2">Developers polishing portfolio projects</p>
                <p className="rounded-xl border border-blue-200 bg-blue-50/50 px-3 py-2">Recruiters evaluating technical signals</p>
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <GlassCard className="fade-in p-6 transition duration-500 ease-out hover:-translate-y-1 hover:shadow-lg" style={staggerDelay(1)}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">How it works</p>
            <div className="space-y-4">
              {workflow.map((item, index) => (
                <div key={item.title} style={staggerDelay(index, 0.07)} className="fade-in rounded-2xl border border-blue-200 bg-blue-50/40 p-4 transition duration-500 ease-out hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-500 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="fade-in p-6 transition duration-500 ease-out hover:-translate-y-1 hover:shadow-lg" style={staggerDelay(2)}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Value you feel</p>
            <p className="mb-5 max-w-2xl text-base leading-7 text-slate-700">
              DevInsight is designed to reduce uncertainty. Instead of guessing what to improve, users get a ranked path to stronger repositories, clearer positioning, and better recruiter conversations.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {outcomes.map((item, index) => (
                <div key={item} style={staggerDelay(index, 0.07)} className="fade-in rounded-2xl border border-emerald-200 bg-emerald-50/45 p-4 text-sm text-slate-800 transition duration-500 ease-out hover:-translate-y-0.5 hover:shadow-md">
                  <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white text-emerald-600">
                    <CheckCircle2 size={16} />
                  </div>
                  <p className="leading-6">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a className="button-primary transition duration-500 ease-out hover:-translate-y-1 hover:shadow-xl" href={loginUrl()}>
                Start with GitHub <Github size={16} />
              </a>
              <Link className="button-secondary transition duration-500 ease-out hover:-translate-y-1 hover:shadow-md" to="/assistant">
                Try AI assistant
              </Link>
            </div>
          </GlassCard>
        </div>
      </div>

      <div
        className={`pointer-events-none fixed inset-x-0 bottom-4 z-40 px-4 transition-all duration-500 sm:bottom-6 ${
          showScrollCta ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-md rounded-2xl border border-sky-200/80 bg-white/90 p-2 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <p className="pl-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">Ready to improve your GitHub?</p>
            <a href={loginUrl()} className="pointer-events-auto inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition duration-300 hover:bg-sky-600">
              Connect now <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
