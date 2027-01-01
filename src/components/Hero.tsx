import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { KEY_METRICS, PROFILE } from '../data/profile';

interface HeroProps {
  onNotify: (message: string) => void;
}

export default function Hero({ onNotify }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onNotify('Email copied');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="top" className="bg-white pt-14 pb-16 md:pt-24 md:pb-24">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Left column: Refined minimal typography */}
          <div className="md:col-span-8 animate-fade">
            <p className="text-sm text-slate-500 mb-5">
              {PROFILE.subtitle}
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              {PROFILE.location}
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5vw,3.9rem)] font-semibold tracking-tight leading-[1.08] text-slate-950 mb-6">
              Sales, marketing, and{' '}
              <span className="italic font-medium text-[#1E40AF]">consumer research.</span>
            </h1>

            <p className="text-base md:text-[17px] leading-[1.72] text-slate-600 max-w-[58ch] mb-8">
              {PROFILE.objective}
            </p>

            <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-2.5 text-white bg-slate-900 rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
              >
                Get in touch
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-slate-700 hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
                    <span className="text-[#1E40AF]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right column: Quiet, crisp portrait & identity */}
          <div className="md:col-span-4 flex flex-col md:items-end animate-fade">
            <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/80 shrink-0">
              {!imgError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Ajoy Saha"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-700 font-display text-3xl font-semibold">
                  AS
                </div>
              )}
            </div>
            <div className="mt-4 md:text-right text-sm space-y-0.5">
              <p className="font-medium text-slate-900">{PROFILE.name}</p>
              <p className="text-slate-500 font-mono text-xs tabular-nums">{PROFILE.phone}</p>
            </div>
          </div>
        </div>

        {/* Calm unboxed key figures row */}
        <div className="mt-16 md:mt-20 pt-8 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-display text-3xl font-semibold text-slate-950 tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="text-sm font-medium text-slate-800 mt-1">{metric.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
