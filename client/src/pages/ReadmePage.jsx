import { Copy, Download, RefreshCcw } from 'lucide-react';
import { useState } from 'react';
import { useAppState } from '../context/AppStateContext';
import EmptyState from '../components/ui/EmptyState';
import GlassCard from '../components/ui/GlassCard';
import LoadingState from '../components/ui/LoadingState';
import SectionHeading from '../components/ui/SectionHeading';

export default function ReadmePage() {
  const { createReadme, readme, loading, authenticated, submitting, snapshot } = useAppState();
  const [copyStatus, setCopyStatus] = useState('Copy README');

  async function handleCopy() {
    if (!readme) return;
    await navigator.clipboard.writeText(readme);
    setCopyStatus('Copied');
    window.setTimeout(() => setCopyStatus('Copy README'), 1200);
  }

  function handleDownload() {
    if (!readme) return;
    const blob = new Blob([readme], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${snapshot.profile.login || 'devinsight'}-README.md`;
    link.click();
    URL.revokeObjectURL(url);
  }

  if (loading) {
    return <LoadingState label="Preparing README context" />;
  }

  if (!authenticated) {
    return <EmptyState title="Connect GitHub first" description="README generation uses your live GitHub profile and repository metadata." />;
  }

  return (
    <div className="space-y-6 fade-in">
      <SectionHeading
        eyebrow="README"
        title="README generator"
        description="Generate a polished markdown profile that you can paste directly into your GitHub README."
        action={
          <button className="button-secondary" onClick={createReadme} type="button" disabled={submitting}>
            <RefreshCcw size={16} className={submitting ? 'animate-spin' : ''} />
            Generate README
          </button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
        <GlassCard>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="panel-title">Markdown output</p>
              <p className="text-sm text-slate-700">Copy or download the generated README.</p>
            </div>
            <div className="flex gap-2">
              <button className="button-secondary" onClick={handleCopy} type="button" disabled={!readme}>
                <Copy size={16} />
                {copyStatus}
              </button>
              <button className="button-secondary" onClick={handleDownload} type="button" disabled={!readme}>
                <Download size={16} />
                Download
              </button>
            </div>
          </div>
          <textarea
            className="min-h-[520px] w-full rounded-[1.5rem] border border-blue-200 bg-blue-50/40 p-5 font-mono text-sm leading-6 text-slate-900 outline-none placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            readOnly
            value={readme || 'Generate a README to see markdown output here.'}
          />
        </GlassCard>

        <GlassCard>
          <p className="panel-title">Profile inputs</p>
          <div className="mt-4 space-y-4 text-sm text-slate-700">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-700 font-semibold">About Me</p>
              <p className="mt-2">Use your bio, focus area, and current role to shape a concise self-introduction.</p>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-700 font-semibold">Tech Stack</p>
              <p className="mt-2">Pull languages and tools from repositories to present your strongest technical surface area.</p>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-700 font-semibold">Projects</p>
              <p className="mt-2">Surface repos with strong traction, clear architecture, or impressive experimentation.</p>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-700 font-semibold">Contact</p>
              <p className="mt-2">Make it easy for recruiters and collaborators to reach you quickly.</p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
