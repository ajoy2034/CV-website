import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, RESEARCH_EXPERIENCE, type WorkItem } from '../data/profile';

interface ResearchAndProjectsProps {
  onSelectWork: (item: WorkItem) => void;
}

export default function ResearchAndProjects({ onSelectWork }: ResearchAndProjectsProps) {
  return (
    <>
      {/* Research Experience */}
      <section id="research" className="py-16 md:py-24 border-t border-slate-200/80 bg-[#F8F9FB]">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div className="mb-10">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-950">
              Research Experience
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-[56ch]">
              UGC-funded quantitative studies conducted at the Department of Marketing, University
              of Barishal.
            </p>
          </div>

          <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
            {RESEARCH_EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
              >
                <div className="md:col-span-3 text-sm text-slate-500">
                  <p className="font-mono tabular-nums text-slate-900 font-medium">{item.year}</p>
                  <p className="mt-0.5">{item.durationOrScope}</p>
                  <p className="font-mono text-xs text-slate-500 tabular-nums mt-2">
                    {item.sampleSize}
                  </p>
                </div>

                <div className="md:col-span-9">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-950 leading-snug tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {item.organization}
                    {item.supervisor ? ` · ${item.supervisor}` : ''}
                  </p>

                  {item.projectTitle && (
                    <p className="mt-4 text-[15px] leading-relaxed text-slate-800">
                      “{item.projectTitle}”
                    </p>
                  )}

                  <ul className="mt-4 space-y-1.5 text-sm text-slate-600 leading-relaxed">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-slate-400 select-none">
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectWork(item)}
                    className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[#1E40AF] hover:text-[#1E3A8A] transition-colors cursor-pointer"
                  >
                    <span>View details</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section id="projects" className="py-16 md:py-24 border-t border-slate-200/80 bg-white">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div className="mb-10">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-950">
              Selected Projects
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-[56ch]">
              Applied marketing work spanning statistical consumer modeling and brand storytelling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 pt-2">
            {PROJECTS.map((item) => (
              <article
                key={item.id}
                className="pt-6 border-t border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500 mb-3">
                    {item.durationOrScope}
                    <span aria-hidden="true" className="mx-2 text-slate-300">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">
                      {item.method}
                      {item.sampleSize ? ` (${item.sampleSize})` : ''}
                    </span>
                  </p>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-950 leading-snug tracking-tight">
                    {item.title}
                  </h3>

                  {item.projectTitle && (
                    <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
                      {item.projectTitle}
                    </p>
                  )}

                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{item.summary}</p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onSelectWork(item)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#1E40AF] hover:text-[#1E3A8A] transition-colors cursor-pointer"
                  >
                    <span>Read overview</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
