/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { Check } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ResearchAndProjects from './components/ResearchAndProjects';
import Leadership from './components/Leadership';
import Credentials from './components/Credentials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WorkDetailModal from './components/WorkDetailModal';
import type { WorkItem } from './data/profile';

export default function App() {
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2200);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <Navbar />

      <main className="flex-1">
        <Hero onNotify={showToast} />
        <ResearchAndProjects onSelectWork={setSelectedWork} />
        <Leadership />
        <Credentials />
        <ContactSection onNotify={showToast} />
      </main>

      <Footer />

      <WorkDetailModal item={selectedWork} onClose={() => setSelectedWork(null)} />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg shadow-md animate-fade"
        >
          <Check className="w-4 h-4 text-sky-300" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
