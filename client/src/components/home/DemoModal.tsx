import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, MessageSquare, Share2, X } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartFree: () => void;
  onOpenWorkspace: () => void;
}

const DEMO_STEPS = [
  {
    title: '1. Import & Index Research Sources',
    description:
      'Upload PDFs, lecture notes, or paste research URLs. Sources are parsed by section and page number so every answer stays traceable.',
    icon: FileText,
    previewTitle: 'Source Ingestion Pipeline',
    previewPoints: [
      'Automatic section & page-number chunking',
      'Supports PDF, Markdown, DOCX, and web articles',
      'Folder-level organization across courses and teams',
    ],
  },
  {
    title: '2. Ask Questions with Grounded Citations',
    description:
      'Query across dozens of papers simultaneously. Click any inline citation badge to inspect the exact source paragraph.',
    icon: MessageSquare,
    previewTitle: 'Grounded Q&A Inspector',
    previewPoints: [
      'Inline [1], [2] badges linked to source excerpts',
      'Cross-document synthesis and methodology comparisons',
      'Zero ungrounded speculation outside active sources',
    ],
  },
  {
    title: '3. Synthesize Notes & Export Insights',
    description:
      'Turn findings into structured literature summaries, study guides, and clean APA or BibTeX bibliographies ready for publication.',
    icon: Share2,
    previewTitle: 'Export & Collaboration',
    previewPoints: [
      'One-click Markdown, PDF brief, and BibTeX export',
      'Shared team notebooks with role-based permissions',
      'Private workspace with zero public model training',
    ],
  },
];

export const DemoModal: React.FC<DemoModalProps> = ({
  isOpen,
  onClose,
  onStartFree,
  onOpenWorkspace,
}) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const current = DEMO_STEPS[step];
  const Icon = current.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 id="demo-modal-title" className="text-base font-semibold text-slate-900 dark:text-white">
              Product Walkthrough
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              See how Smart Research Assistant fits into your daily workflow
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product walkthrough"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Step Tabs */}
          <div className="grid grid-cols-3 gap-2">
            {DEMO_STEPS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setStep(idx)}
                className={`px-3 py-2 rounded-xl text-xs font-medium border text-left transition-colors ${
                  step === idx
                    ? 'border-[#2563EB] bg-blue-50/70 dark:bg-blue-950/50 text-[#1D4ED8] dark:text-blue-300'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                Step {idx + 1}
              </button>
            ))}
          </div>

          {/* Active Step Card */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-5 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950 text-[#2563EB] dark:text-blue-400 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {current.title}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {current.description}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                {current.previewTitle}
              </div>
              <ul className="space-y-1.5">
                {current.previewPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenWorkspace();
            }}
            className="w-full sm:w-auto px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Open Interactive Workspace
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartFree();
            }}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Get Started Free</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartFree: () => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({
  isOpen,
  onClose,
  onStartFree,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pricing-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h3 id="pricing-modal-title" className="text-base font-semibold text-slate-900 dark:text-white">
            Plans &amp; Academic Access
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pricing dialog"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                Research Preview — Free
              </span>
              <span className="text-xs font-medium text-[#2563EB] dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2.5 py-0.5 rounded-full">
                Available Now
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Full access to document uploads, citation-grounded Q&amp;A, smart summaries, and structured notebooks is currently free for students, researchers, and teams. University and enterprise plans will be announced soon.
            </p>
          </div>
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartFree();
              }}
              className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium transition-colors"
            >
              Get Started Free
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
