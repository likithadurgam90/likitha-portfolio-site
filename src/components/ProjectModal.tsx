import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Plus, X } from 'lucide-react';
import { ShowcaseItem } from '../data/portfolio';

interface ProjectModalProps {
  item: ShowcaseItem | null;
  onClose: () => void;
}

interface ComplaintTicket {
  id: string;
  title: string;
  category: 'IT & Access' | 'Facilities' | 'Academic' | 'General';
  status: 'Submitted' | 'In Review' | 'Resolved';
  promptDraft: string;
}

const INITIAL_TICKETS: ComplaintTicket[] = [
  {
    id: 'RK-104',
    title: 'Lab workstation software login error',
    category: 'IT & Access',
    status: 'In Review',
    promptDraft:
      'Summarize ticket RK-104 in one line, classify as IT & Access, and draft a polite step-by-step response requesting the workstation ID.',
  },
  {
    id: 'RK-103',
    title: 'Course portal attendance sync delay',
    category: 'Academic',
    status: 'Resolved',
    promptDraft:
      'Draft a concise resolution notice confirming the portal record sync was refreshed and inviting the user to verify.',
  },
];

function buildPromptDraft(id: string, title: string, category: string) {
  return `Role: Support Triage Assistant. Ticket ${id} (${category}): "${title}". Task: Acknowledge receipt empathetically, identify the key detail to verify next, and suggest a structured status update under 3 sentences.`;
}

export default function ProjectModal({ item, onClose }: ProjectModalProps) {
  const [tab, setTab] = useState<'overview' | 'demo'>('overview');
  const [tickets, setTickets] = useState<ComplaintTicket[]>(INITIAL_TICKETS);
  const [selectedTicketId, setSelectedTicketId] = useState<string>(INITIAL_TICKETS[0].id);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ComplaintTicket['category']>('IT & Access');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setTab('overview');
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const selectedTicket = tickets.find((t) => t.id === selectedTicketId) ?? tickets[0];

  const handleRaiseComplaint = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    const nextNum = 105 + tickets.length;
    const id = `RK-${nextNum}`;
    const created: ComplaintTicket = {
      id,
      title: trimmed,
      category: newCategory,
      status: 'Submitted',
      promptDraft: buildPromptDraft(id, trimmed, newCategory),
    };
    setTickets((prev) => [created, ...prev]);
    setSelectedTicketId(id);
    setNewTitle('');
  };

  const advanceStatus = (ticketId: string) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== ticketId) return t;
        const next: ComplaintTicket['status'] =
          t.status === 'Submitted'
            ? 'In Review'
            : t.status === 'In Review'
              ? 'Resolved'
              : 'Resolved';
        return { ...t, status: next };
      }),
    );
  };

  const copyPrompt = async (ticket: ComplaintTicket) => {
    try {
      await navigator.clipboard.writeText(ticket.promptDraft);
      setCopiedId(ticket.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#FAF8F4]/15 bg-[#14110F] text-[#FAF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#FAF8F4]/10 px-6 py-5 md:px-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#E07A48]">{item.meta}</p>
            <h3 id="modal-title" className="font-display mt-1 text-2xl font-medium md:text-3xl">
              {item.title}
            </h3>
            <p className="mt-0.5 text-sm text-[#B8AEA5]">{item.subtitle}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {item.repoUrl && (
              <a
                href={item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#BA5525] px-3.5 text-xs font-medium text-[#FAF8F4] transition-colors hover:bg-[#C76231] whitespace-nowrap shrink-0"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#FAF8F4]/15 text-[#FAF8F4] transition-colors hover:bg-[#FAF8F4]/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Optional tab bar for Rakshak AI interactive walkthrough */}
        {item.interactiveDemo && (
          <div className="flex items-center gap-6 border-b border-[#FAF8F4]/10 px-6 md:px-8">
            <button
              type="button"
              onClick={() => setTab('overview')}
              className={`-mb-px min-h-[44px] border-b-2 text-sm font-medium transition-colors cursor-pointer ${
                tab === 'overview'
                  ? 'border-[#E07A48] text-[#FAF8F4]'
                  : 'border-transparent text-[#B8AEA5] hover:text-[#FAF8F4]'
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => setTab('demo')}
              className={`-mb-px min-h-[44px] border-b-2 text-sm font-medium transition-colors cursor-pointer ${
                tab === 'demo'
                  ? 'border-[#E07A48] text-[#FAF8F4]'
                  : 'border-transparent text-[#B8AEA5] hover:text-[#FAF8F4]'
              }`}
            >
              Interactive Workflow Preview
            </button>
          </div>
        )}

        {/* Modal body */}
        <div className="overflow-y-auto px-6 py-6 md:px-8 md:py-8">
          {tab === 'overview' ? (
            <div className="space-y-8">
              <div className="overflow-hidden rounded-xl border border-[#FAF8F4]/10 bg-[#0E0C0B]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] max-h-[340px] w-full object-cover"
                />
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#FAF8F4]">Summary</h4>
                <p className="mt-2 max-w-3xl text-[15px] leading-[1.7] text-[#C8BEB5]">
                  {item.summary}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#FAF8F4]">Key Contributions</h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-[1.65] text-[#C8BEB5]">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E07A48]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#FAF8F4]/10 pt-6">
                <h4 className="text-xs font-medium tracking-wide text-[#B8AEA5]">
                  Concepts & Technologies
                </h4>
                <p className="mt-2 text-sm text-[#FAF8F4]">{item.tools.join(' · ')}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <p className="text-sm leading-relaxed text-[#B8AEA5]">
                Client-side workflow walkthrough illustrating how Rakshak AI organizes complaint
                submissions, tracks resolution status, and structures prompt templates for response
                handling. Sample records stay in your browser session.
              </p>

              {/* Raise complaint form */}
              <form
                onSubmit={handleRaiseComplaint}
                className="grid grid-cols-1 gap-3 border-b border-[#FAF8F4]/10 pb-6 sm:grid-cols-12"
              >
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Describe a sample complaint to raise..."
                  className="min-h-[44px] rounded-md border border-[#FAF8F4]/15 bg-[#0E0C0B] px-3.5 text-sm text-[#FAF8F4] placeholder:text-[#7E746B] sm:col-span-6"
                />
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as ComplaintTicket['category'])}
                  aria-label="Complaint category"
                  className="min-h-[44px] rounded-md border border-[#FAF8F4]/15 bg-[#0E0C0B] px-3 text-sm text-[#FAF8F4] sm:col-span-3"
                >
                  <option value="IT & Access">IT & Access</option>
                  <option value="Academic">Academic</option>
                  <option value="Facilities">Facilities</option>
                  <option value="General">General</option>
                </select>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[#BA5525] px-4 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#C76231] whitespace-nowrap shrink-0 sm:col-span-3 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Raise Ticket
                </button>
              </form>

              {/* Ticket tracker + structured prompt viewer */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="divide-y divide-[#FAF8F4]/10 md:col-span-7">
                  {tickets.map((t) => {
                    const active = selectedTicket?.id === t.id;
                    return (
                      <div
                        key={t.id}
                        className={`flex items-start justify-between gap-4 py-4 ${
                          active ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedTicketId(t.id)}
                          className="flex-1 text-left cursor-pointer"
                        >
                          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#B8AEA5]">
                            <span className="font-mono text-[#E07A48] tabular-nums">{t.id}</span>
                            <span aria-hidden="true">·</span>
                            <span>{t.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#FAF8F4]">{t.status}</span>
                          </div>
                          <p className="mt-1 text-sm font-medium text-[#FAF8F4]">{t.title}</p>
                        </button>
                        {t.status !== 'Resolved' && (
                          <button
                            type="button"
                            onClick={() => advanceStatus(t.id)}
                            className="min-h-[34px] rounded-md border border-[#FAF8F4]/20 px-3 text-xs font-medium text-[#FAF8F4] transition-colors hover:border-[#E07A48] hover:text-[#E07A48] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {t.status === 'Submitted' ? 'Start Review' : 'Mark Resolved'}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {selectedTicket && (
                  <div className="rounded-xl border border-[#FAF8F4]/10 bg-[#0E0C0B] p-5 md:col-span-5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-[#E07A48]">
                        Prompt Template · {selectedTicket.id}
                      </p>
                      <button
                        type="button"
                        onClick={() => copyPrompt(selectedTicket)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#B8AEA5] hover:text-[#FAF8F4] cursor-pointer"
                      >
                        {copiedId === selectedTicket.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#E07A48]" />
                            Copied
                          </>
                        ) : (
                          'Copy'
                        )}
                      </button>
                    </div>
                    <p className="mt-3 font-mono text-xs leading-relaxed text-[#D8CFC6]">
                      {selectedTicket.promptDraft}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
