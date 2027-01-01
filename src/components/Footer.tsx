import { PROFILE } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-500">
        <p>
          © {year} {PROFILE.name}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={PROFILE.cvUrl}
            download="AJOY_SAHA_CV.pdf"
            className="hover:text-slate-900 transition-colors"
          >
            Download CV
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-slate-900 transition-colors"
          >
            LinkedIn
          </a>
          <a href="#top" className="hover:text-slate-900 transition-colors">
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
