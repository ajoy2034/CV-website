import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE, REFERENCES } from '../data/profile';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export default function ContactSection({ onNotify }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    onNotify(`${label} copied`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatusNote('');

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setError('Please enter both your name and a brief message.');
      return;
    }

    setError('');
    const subject = encodeURIComponent(`Inquiry from ${trimmedName}`);
    const bodyLines = [
      trimmedMessage,
      '',
      `— ${trimmedName}`,
      senderEmail.trim() ? `Reply to: ${senderEmail.trim()}` : '',
    ].filter(Boolean);

    const mailtoHref = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
    window.location.href = mailtoHref;
    setStatusNote('Opening your email client with this draft.');
  };

  return (
    <section id="contact" className="py-16 md:py-24 border-t border-slate-200/80 bg-[#F8F9FB]">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Contact & References */}
          <div className="lg:col-span-6 space-y-12">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-950">
                Contact
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-[48ch] leading-relaxed">
                Open to opportunities in sales, marketing, and consumer research.
              </p>

              <dl className="mt-7 space-y-3.5 text-sm sm:text-[15px]">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <dt className="text-slate-500 w-16 shrink-0">Email</dt>
                  <dd className="flex items-center gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-slate-900 font-medium hover:text-[#1E40AF] transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE.email, 'main', 'Email')}
                      aria-label="Copy email address"
                      className="text-slate-400 hover:text-[#1E40AF] transition-colors cursor-pointer"
                    >
                      {copiedKey === 'main' ? (
                        <Check className="w-3.5 h-3.5 text-[#1E40AF]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </dd>
                </div>

                <div className="flex items-baseline gap-3">
                  <dt className="text-slate-500 w-16 shrink-0">Phone</dt>
                  <dd>
                    <a
                      href={`tel:${PROFILE.phone.replace(/[^0-9+]/g, '')}`}
                      className="font-mono text-slate-900 hover:text-[#1E40AF] transition-colors tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                  </dd>
                </div>

                <div className="flex items-baseline gap-3">
                  <dt className="text-slate-500 w-16 shrink-0">LinkedIn</dt>
                  <dd>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#1E40AF] hover:text-[#1E3A8A] transition-colors"
                    >
                      <span>{PROFILE.linkedinLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="flex items-baseline gap-3">
                  <dt className="text-slate-500 w-16 shrink-0">Address</dt>
                  <dd className="text-slate-600 leading-relaxed">{PROFILE.address}</dd>
                </div>
              </dl>
            </div>

            <div className="pt-8 border-t border-slate-200/80">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-950 mb-5">
                References
              </h3>
              <div className="space-y-5">
                {REFERENCES.map((ref) => (
                  <div key={ref.email}>
                    <p className="text-sm sm:text-[15px] font-semibold text-slate-950">
                      {ref.name}
                    </p>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {ref.title}, {ref.department}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <a
                        href={`mailto:${ref.email}`}
                        className="text-sm text-[#1E40AF] hover:text-[#1E3A8A] transition-colors break-all"
                      >
                        {ref.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(ref.email, ref.email, `${ref.name}’s email`)}
                        aria-label={`Copy email for ${ref.name}`}
                        className="text-slate-400 hover:text-[#1E40AF] transition-colors cursor-pointer"
                      >
                        {copiedKey === ref.email ? (
                          <Check className="w-3.5 h-3.5 text-[#1E40AF]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Calm minimal email form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-950">
                  Send a message
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Opens as a pre-filled draft in your email app.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:border-[#1E40AF] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Email <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:border-[#1E40AF] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a brief message..."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:border-[#1E40AF] transition-colors resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              )}

              {statusNote && (
                <p role="status" className="text-sm text-[#1E40AF]">
                  {statusNote}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Open in email app
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
