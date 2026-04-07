import { ArrowRight, BrainCircuit, Code2, FileText, Github, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { loginUrl } from '../api/devinsight';
import GlassCard from '../components/ui/GlassCard';

const highlights = [
  { icon: BrainCircuit, title: 'AI profile intelligence', text: 'Groq-powered feedback on strengths, gaps, and growth opportunities.' },
  { icon: Code2, title: 'Repository analysis', text: 'Understand stars, forks, languages, and project quality at a glance.' },
  { icon: FileText, title: 'README generation', text: 'Generate a polished README with contact and project positioning.' },
  { icon: ShieldCheck, title: 'Recruiter mode', text: 'Present a simplified, hireability-focused profile view.' },
];

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="fade-in">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-300/60 bg-sky-100/50 px-4 py-2 text-sm text-sky-700 font-medium">
              <Sparkles size={16} /> Built for hackathon-grade GitHub analysis
            </div>
            <h1 className="font-display text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              Turn a GitHub profile into a career-grade insight engine.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              DevInsight analyzes GitHub data, generates AI recommendations through Groq, and packages your profile into dashboards, README drafts, and recruiter-ready views.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="button-primary" href={loginUrl()}>
                Connect GitHub <ArrowRight size={18} />
              </a>
              <Link className="button-secondary" to="/dashboard">
                Preview dashboard
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ['Groq AI', 'mixtral-8x7b-32768 / llama3-70b-8192'],
                ['GitHub API', 'Profiles, repos, languages, activity'],
                ['Visual stack', 'Tailwind, Recharts, React Router'],
              ].map(([label, value]) => (
                <GlassCard key={label} className="p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-700 font-semibold">{label}</p>
                  <p className="mt-2 text-sm text-slate-900 font-medium">{value}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          <div className="grid gap-4 fade-in">
            <GlassCard className="relative overflow-hidden p-0 shadow-lg">
              <div className="bg-gradient-to-br from-sky-200/30 via-violet-200/20 to-transparent p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-sky-700 font-bold">Live snapshot</p>
                <h2 className="mt-3 font-display text-3xl font-bold text-slate-900">Intelligence dashboard</h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-slate-700">
                  Score repositories, infer skill coverage, and generate AI guidance for engineers, recruiters, and portfolio owners.
                </p>
              </div>
              <div className="grid gap-3 p-6 sm:grid-cols-2">
                {highlights.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-3xl border border-blue-200 bg-blue-50/60 p-4">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                      <Icon size={18} />
                    </div>
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{text}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
