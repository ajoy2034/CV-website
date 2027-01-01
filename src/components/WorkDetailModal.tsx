import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { WorkItem } from '../data/profile';

interface WorkDetailModalProps {
  item: WorkItem | null;
  onClose: () => void;
}

export default function WorkDetailModal({ item, onClose }: WorkDetailModalProps) {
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
    >
      <div
        className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl animate-fade">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <p className="text-xs text-slate-500 mb-2">
              <span className="font-medium text-[#1E40AF]">{item.kind}</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span className="font-mono tabular-nums">{item.year}</span>
              {item.durationOrScope && (
                <>
                  <span aria-hidden="true" className="mx-2 text-slate-300">
                    ·
                  </span>
                  <span>{item.durationOrScope}</span>
                </>
              )}
            </p>
            <h2
              id="work-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight tracking-tight"
            >
              {item.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pb-5 border-b border-slate-100">
            <div>
              <dt className="text-xs font-medium text-slate-500">Organization</dt>
              <dd className="text-slate-900 mt-1">{item.organization}</dd>
            </div>
            {item.supervisor && (
              <div>
                <dt className="text-xs font-medium text-slate-500">Faculty Supervision</dt>
                <dd className="text-slate-900 mt-1">{item.supervisor}</dd>
              </div>
            )}
            {item.method && (
              <div>
                <dt className="text-xs font-medium text-slate-500">Methodology</dt>
                <dd className="text-slate-900 mt-1">{item.method}</dd>
              </div>
            )}
            {item.sampleSize && (
              <div>
                <dt className="text-xs font-medium text-slate-500">Sample Size</dt>
                <dd className="text-slate-900 font-mono tabular-nums mt-1">{item.sampleSize}</dd>
              </div>
            )}
          </dl>

          {item.projectTitle && (
            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-2">Study Title / Scope</h3>
              <p className="text-base font-medium text-slate-900 leading-relaxed">
                {item.projectTitle}
              </p>
            </div>
          )}

          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-2">Overview</h3>
            <p className="text-[15px] text-slate-700 leading-relaxed">{item.summary}</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-3">Key Contributions</h3>
            <ul className="space-y-2.5 text-[15px] text-slate-700 leading-relaxed">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-[#1E40AF] select-none">
                    —
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
