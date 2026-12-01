import React from 'react';
import { FileText, FolderTree, Globe, MessageSquare, Share2, Upload } from 'lucide-react';

export const UploadSourcesIllustration: React.FC = () => (
  <div className="h-32 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3 flex flex-col justify-between">
    <div className="flex items-center justify-between">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-200">
        <Upload className="w-3.5 h-3.5 text-[#2563EB]" />
        Drop PDFs or URLs
      </span>
      <span className="text-[10px] font-medium text-slate-400">3 files</span>
    </div>
    <div className="space-y-1.5">
      <div className="flex items-center justify-between px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-[10px]">
        <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 truncate">
          <FileText className="w-3 h-3 text-[#2563EB]" />
          Thesis_Draft_v3.pdf
        </span>
        <span className="text-emerald-600 dark:text-emerald-400 font-medium">100%</span>
      </div>
      <div className="flex items-center justify-between px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-[10px]">
        <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 truncate">
          <Globe className="w-3 h-3 text-slate-400" />
          nature.com/articles/s41586
        </span>
        <span className="text-[#2563EB] font-medium">Indexed</span>
      </div>
    </div>
  </div>
);

export const OrganizeNotesIllustration: React.FC = () => (
  <div className="h-32 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3 flex flex-col justify-between">
    <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-200">
      <FolderTree className="w-3.5 h-3.5 text-[#2563EB]" />
      <span>Structured Notebooks</span>
    </div>
    <div className="grid grid-cols-2 gap-2">
      <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
        <div className="text-[10px] font-semibold text-slate-800 dark:text-slate-200">
          Literature
        </div>
        <div className="text-[9px] text-slate-400 mt-0.5">14 notes · 6 PDFs</div>
      </div>
      <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-900">
        <div className="text-[10px] font-semibold text-[#2563EB] dark:text-blue-400">
          Key Claims
        </div>
        <div className="text-[9px] text-slate-400 mt-0.5">9 verified tags</div>
      </div>
    </div>
  </div>
);

export const AskQuestionsIllustration: React.FC = () => (
  <div className="h-32 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3 flex flex-col justify-between">
    <div className="px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center gap-1.5 text-[10px] text-slate-600 dark:text-slate-300">
      <MessageSquare className="w-3 h-3 text-[#2563EB] shrink-0" />
      <span className="truncate">"What sample size was used in Study B?"</span>
    </div>
    <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-[10px] text-slate-700 dark:text-slate-300 leading-snug">
      Cohort included n = 1,420 participants across 4 sites
      <span className="ml-1 px-1 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-[#2563EB] dark:text-blue-400 font-semibold text-[9px]">
        p. 8
      </span>
    </div>
  </div>
);

export const ExportInsightsIllustration: React.FC = () => (
  <div className="h-32 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3 flex flex-col justify-between">
    <div className="flex items-center justify-between text-[11px] font-medium text-slate-700 dark:text-slate-200">
      <span className="flex items-center gap-1.5">
        <Share2 className="w-3.5 h-3.5 text-[#2563EB]" />
        Export Ready
      </span>
      <span className="text-[10px] text-slate-400">APA / BibTeX</span>
    </div>
    <div className="flex items-center gap-1.5">
      {['Markdown', 'PDF Brief', 'BibTeX'].map((fmt) => (
        <span
          key={fmt}
          className="flex-1 text-center py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-medium text-slate-700 dark:text-slate-200"
        >
          {fmt}
        </span>
      ))}
    </div>
    <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
      <div className="h-full w-4/5 rounded-full bg-[#2563EB]" />
    </div>
  </div>
);
