import React from 'react';
import { BookOpen, CheckCircle2, FileText, Lock, Quote } from 'lucide-react';

export const WorkspacePreview: React.FC = () => {
  return (
    <div
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_8px_30px_rgba(15,23,42,0.06)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.4)] overflow-hidden"
      role="img"
      aria-label="Detailed workspace preview showing source document excerpt alongside verified synthesis and citations"
    >
      {/* Top Toolbar */}
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#2563EB]" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
            Systematic Review · Neural Scaling Laws
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <Lock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
          Private Workspace
        </span>
      </div>

      {/* Dual Pane Content */}
      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
        {/* Source Excerpt */}
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50/40 dark:bg-slate-950/20">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200">
              <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
              Source Excerpt
            </span>
            <span className="text-[10px] font-medium text-slate-400">Page 14 of 28</span>
          </div>

          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-100">
              4.2 Empirical Evaluation
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Across all three benchmark suites,{' '}
              <mark className="px-1 py-0.5 rounded bg-blue-50 dark:bg-blue-950/80 text-[#1D4ED8] dark:text-blue-300 font-medium">
                compute-optimal allocation reduced validation loss by 14.2%
              </mark>{' '}
              while holding inference latency constant across 7B and 13B parameter regimes.
            </p>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 pt-1">
            <span>DOI: 10.48550/arXiv.2501.0412</span>
            <span className="text-[#2563EB] font-medium">Jump to page</span>
          </div>
        </div>

        {/* Synthesized Output & Verification */}
        <div className="p-4 sm:p-5 space-y-3 bg-white dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200">
              <Quote className="w-3.5 h-3.5 text-[#2563EB]" />
              Verified Synthesis
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" />
              Cited
            </span>
          </div>

          <div className="space-y-2 text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
            <p>
              Optimal token-to-parameter scaling consistently lowers validation loss without adding serving overhead
              <span className="ml-1 px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-[#2563EB] dark:text-blue-400 font-semibold text-[10px]">
                [1]
              </span>
              .
            </p>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Formatted Citation (APA)
              </div>
              <p className="text-[10px] text-slate-600 dark:text-slate-300 font-mono leading-relaxed">
                Hoffmann, J., &amp; Alver, M. (2025). Compute-optimal scaling in domain corpora. p. 14.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
