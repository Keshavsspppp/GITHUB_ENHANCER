import { useMemo, useState } from 'react';
import { Bot, Send } from 'lucide-react';
import EmptyState from '../components/ui/EmptyState';
import GlassCard from '../components/ui/GlassCard';
import SectionHeading from '../components/ui/SectionHeading';
import { loginUrl, askGithubAssistant } from '../api/devinsight';
import { useAppState } from '../context/AppStateContext';

function MessageBubble({ role, content }) {
  const isUser = role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm sm:max-w-[78%] ${
          isUser
            ? 'bg-sky-500 text-white'
            : 'border border-blue-200 bg-white/90 text-slate-800'
        }`}
      >
        {content}
      </div>
    </div>
  );
}

export default function AssistantPage() {
  const { authenticated, snapshot, loading } = useAppState();
  const [question, setQuestion] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi! I can help analyze your GitHub profile. Ask me things like: "How can I improve hireability?" or "What should I fix in my top repositories first?"',
    },
  ]);

  const canSend = question.trim().length > 0 && !submitting;

  const hints = useMemo(
    () => [
      'What are the top 3 improvements for my GitHub profile?',
      'Which repositories should I prioritize for recruiters?',
      'What skills seem missing from my current profile?',
    ],
    []
  );

  async function handleSend() {
    const prompt = question.trim();
    if (!prompt || submitting) {
      return;
    }

    const userMessage = { role: 'user', content: prompt };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setQuestion('');
    setError('');
    setSubmitting(true);

    try {
      const response = await askGithubAssistant(prompt, snapshot, nextMessages);
      setMessages((prev) => [...prev, { role: 'assistant', content: response?.answer || 'I could not generate an answer right now.' }]);
    } catch (requestError) {
      setError(requestError?.response?.data?.message || requestError?.message || 'Unable to get assistant response');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'I hit a temporary issue while generating an answer. Please try again in a moment.',
        },
      ]);
    } finally {
      setSubmitting(false);
    }
  }

  function handleKeyDown(event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      handleSend();
    }
  }

  if (loading) {
    return null;
  }

  if (!authenticated) {
    return (
      <EmptyState
        title="Connect GitHub to use assistant"
        description="The assistant uses your GitHub profile and repositories to answer personalized questions."
        action={
          <a className="button-primary" href={loginUrl()}>
            Connect GitHub
          </a>
        }
      />
    );
  }

  return (
    <div className="space-y-6 fade-in">
      <SectionHeading
        eyebrow="AI Assistant"
        title="Ask About Your GitHub"
        description="Get answers and practical suggestions based on your profile, repositories, and activity."
      />

      {error ? (
        <div className="surface-panel border-rose-200/70 bg-rose-50/70 px-4 py-3 text-sm font-medium text-rose-700">
          {error}
        </div>
      ) : null}

      <GlassCard className="overflow-hidden p-0">
        <div className="border-b border-blue-100 bg-blue-50/60 px-5 py-4">
          <div className="flex items-center gap-2 text-slate-800">
            <Bot size={18} className="text-sky-600" />
            <p className="font-semibold">DevInsight GitHub Assistant</p>
          </div>
          <p className="mt-1 text-xs text-slate-600">Answers are grounded in your connected GitHub data.</p>
        </div>

        <div className="h-[420px] space-y-3 overflow-y-auto bg-white/70 p-5">
          {messages.map((message, index) => (
            <MessageBubble key={`${message.role}-${index}`} role={message.role} content={message.content} />
          ))}
          {submitting ? (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-600">
                Thinking...
              </div>
            </div>
          ) : null}
        </div>

        <div className="border-t border-blue-100 bg-white px-4 py-4 sm:px-5">
          <div className="mb-3 flex flex-wrap gap-2">
            {hints.map((hint) => (
              <button
                key={hint}
                type="button"
                onClick={() => setQuestion(hint)}
                className="rounded-full border border-blue-200 bg-blue-50/70 px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-sky-300 hover:bg-sky-50"
              >
                {hint}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <textarea
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              onKeyDown={handleKeyDown}
              rows={3}
              placeholder="Ask a question about your GitHub profile, repos, skills, or improvements..."
              className="input-field min-h-[92px] resize-y"
            />
            <button type="button" className="button-primary sm:self-end" disabled={!canSend} onClick={handleSend}>
              <Send size={16} />
              Send
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-500">Tip: Press Ctrl/Cmd + Enter to send quickly.</p>
        </div>
      </GlassCard>
    </div>
  );
}
