import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from 'lucide-react';
import { PROFILE, RESUME_PDF_URL } from '../data/portfolio';

interface ContactFooterProps {
  onOpenResume: () => void;
}

export default function ContactFooter({ onOpenResume }: ContactFooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setFeedback('Please fill in your name, email, and message before continuing.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFeedback('Your email client has been opened with your message drafted.');
  };

  return (
    <footer id="contact" className="bg-[#FAF8F4] text-[#1C1816]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Headline & direct links */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#BA5525]">Contact</p>
            <h2 className="font-display mt-3 text-[clamp(2.15rem,4vw,3.4rem)] font-normal leading-[1.08] tracking-tight text-[#1C1816] text-balance">
              Let’s build something <em className="italic text-[#BA5525]">thoughtful</em> together.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-[1.7] text-[#463F3A]">
              I’m open to software development internships, entry-level engineering roles, and
              collaborative learning projects involving Python, DBMS, and prompt engineering.
            </p>

            <div className="mt-10 divide-y divide-[#1C1816]/12 border-y border-[#1C1816]/12">
              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[40px] items-center gap-3 text-sm font-medium text-[#1C1816] transition-colors hover:text-[#BA5525]"
                >
                  <Mail className="h-4 w-4 text-[#BA5525]" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#1C1816]/15 px-3 text-xs font-medium text-[#1C1816] transition-colors hover:border-[#BA5525] hover:text-[#BA5525] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#BA5525]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="py-4">
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex min-h-[40px] items-center gap-3 text-sm font-medium text-[#1C1816] tabular-nums transition-colors hover:text-[#BA5525]"
                >
                  <Phone className="h-4 w-4 text-[#BA5525]" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#1C1816] transition-colors hover:text-[#BA5525]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4 text-[#BA5525]" />
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#1C1816] transition-colors hover:text-[#BA5525]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4 text-[#BA5525]" />
                  </a>
                </div>

                <a
                  href={RESUME_PDF_URL}
                  download="Likitha_Durgam_Resume.pdf"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#1C1816] transition-colors hover:text-[#BA5525]"
                >
                  <Download className="h-4 w-4 text-[#BA5525]" />
                  <span>Download Resume PDF</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Clean mailto composer */}
          <div className="lg:col-span-6 lg:pl-8">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#1C1816]/12 bg-[#F2EDE5]/65 p-6 md:p-8"
              noValidate
            >
              <h3 className="font-display text-2xl font-medium text-[#1C1816]">Send a message</h3>
              <p className="mt-1.5 text-sm text-[#5C534C]">
                Opens your default email application pre-addressed to {PROFILE.email}.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#463F3A]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Sharma"
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#1C1816]/15 bg-[#FAF8F4] px-3.5 text-sm text-[#1C1816] placeholder:text-[#8E847C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#463F3A]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#1C1816]/15 bg-[#FAF8F4] px-3.5 text-sm text-[#1C1816] placeholder:text-[#8E847C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#463F3A]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a role, project idea, or quick hello..."
                    className="mt-1.5 w-full rounded-md border border-[#1C1816]/15 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1816] placeholder:text-[#8E847C]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#1C1816] px-5 text-sm font-medium text-[#FAF8F4] transition-colors duration-150 hover:bg-[#BA5525] cursor-pointer"
                >
                  Open in Email Client
                </button>

                {feedback && (
                  <p className="text-xs leading-relaxed text-[#463F3A]" role="status">
                    {feedback}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Minimal footer bar */}
      <div className="border-t border-[#1C1816]/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#5C534C] sm:flex-row sm:items-center lg:px-10">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#about" className="hover:text-[#1C1816] transition-colors">
              About
            </a>
            <a href="#experience" className="hover:text-[#1C1816] transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-[#1C1816] transition-colors">
              Projects
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-[#1C1816] transition-colors cursor-pointer"
            >
              Resume
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
