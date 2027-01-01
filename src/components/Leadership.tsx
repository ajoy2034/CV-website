import { useState } from 'react';
import { LEADERSHIP_ITEMS, type LeadershipCategory } from '../data/profile';

const FILTER_OPTIONS: { id: LeadershipCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'campus', label: 'Campus & Strategy' },
  { id: 'community', label: 'Community & Relief' },
];

export default function Leadership() {
  const [activeFilter, setActiveFilter] = useState<LeadershipCategory>('all');

  const getCount = (id: LeadershipCategory) =>
    id === 'all'
      ? LEADERSHIP_ITEMS.length
      : LEADERSHIP_ITEMS.filter((item) => item.category === id).length;

  const filteredItems =
    activeFilter === 'all'
      ? LEADERSHIP_ITEMS
      : LEADERSHIP_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section id="leadership" className="py-16 md:py-24 border-t border-slate-200/80 bg-[#F8F9FB]">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-950">
              Leadership &amp; Volunteering
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-[52ch]">
              Campus organizations, case studies, and community service initiatives.
            </p>
          </div>

          {/* Minimal underline filter tabs */}
          <div
            role="tablist"
            aria-label="Filter leadership roles"
            className="flex items-center gap-6 border-b border-slate-200 self-start md:self-auto shrink-0"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`pb-2.5 -mb-px text-sm border-b-[1.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#1E40AF] text-slate-950 font-medium'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {option.label}{' '}
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {getCount(option.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-2">
          {filteredItems.map((item) => (
            <article key={item.id} className="pt-5 border-t border-slate-200">
              <div className="flex items-baseline justify-between gap-2 text-xs text-slate-500 mb-2">
                <span>{item.categoryLabel}</span>
                {item.impact && (
                  <span className="font-mono tabular-nums text-slate-500">{item.impact}</span>
                )}
              </div>

              <h3 className="text-base font-semibold text-slate-950 leading-snug">
                {item.role}
              </h3>
              <p className="text-sm text-[#1E40AF] mt-0.5">{item.organization}</p>

              <p className="text-sm text-slate-600 leading-relaxed mt-3">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
