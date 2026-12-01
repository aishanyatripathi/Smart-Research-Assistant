import React, { useState } from 'react';
import {
  Check,
  FileText,
  Folder,
  FolderOpen,
  Globe,
  MessageSquare,
  NotebookPen,
  Quote,
  Search,
  Send,
  Sparkles,
} from 'lucide-react';

interface PaperItem {
  id: string;
  title: string;
  meta: string;
  kind: 'pdf' | 'web';
  selected: boolean;
}

const FOLDERS = [
  { id: 'lit-review', name: 'Literature Review', count: 12 },
  { id: 'ml-systems', name: 'ML Systems', count: 8 },
  { id: 'clinical', name: 'Clinical Trials', count: 5 },
  { id: 'seminars', name: 'Seminar Notes', count: 9 },
];

const INITIAL_PAPERS: PaperItem[] = [
  {
    id: 'p1',
    title: 'Hybrid Retrieval for Long Docs.pdf',
    meta: '24 pages · Indexed',
    kind: 'pdf',
    selected: true,
  },
  {
    id: 'p2',
    title: 'Citation Grounding Benchmark.pdf',
    meta: '16 pages · Indexed',
    kind: 'pdf',
    selected: true,
  },
  {
    id: 'p3',
    title: 'acl-anthology.org/2025.findings',
    meta: 'Web article · Synced',
    kind: 'web',
    selected: true,
  },
];

export const DashboardIllustration: React.FC = () => {
  const [activeFolder, setActiveFolder] = useState('lit-review');
  const [papers, setPapers] = useState(INITIAL_PAPERS);

  const togglePaper = (id: string) => {
    setPapers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, selected: !p.selected } : p))
    );
  };

  return (
    <div
      className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_8px_30px_rgba(15,23,42,0.07)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] overflow-hidden text-left select-none"
      role="img"
      aria-label="Smart Research Assistant application workspace showing folder sidebar, uploaded research papers, AI chat panel, notes panel, summary cards, and citation list"
    >
      {/* Application Top Chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
          <div className="h-3.5 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
            Workspace <span className="mx-1 text-slate-300 dark:text-slate-600">/</span>{' '}
            <span className="text-slate-800 dark:text-slate-200 font-semibold">
              {FOLDERS.find((f) => f.id === activeFolder)?.name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400">
            <Search className="w-3 h-3" />
            <span>Search sources...</span>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400 text-[10px] font-semibold border border-blue-100 dark:border-blue-900">
            3 Active Sources
          </span>
        </div>
      </div>

      {/* Main 3-Pane Application Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[420px]">
        {/* Left: Folder Sidebar + Uploaded Research Papers */}
        <div className="sm:col-span-4 border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Folder Sidebar */}
            <div>
              <div className="px-1.5 mb-1.5 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Folders
                </span>
                <span className="text-[10px] text-slate-400">4</span>
              </div>
              <div className="space-y-0.5">
                {FOLDERS.map((folder) => {
                  const isActive = folder.id === activeFolder;
                  return (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() => setActiveFolder(folder.id)}
                      className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${
                        isActive
                          ? 'bg-white dark:bg-slate-800 text-[#2563EB] dark:text-blue-400 shadow-sm border border-slate-200/80 dark:border-slate-700'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        {isActive ? (
                          <FolderOpen className="w-3.5 h-3.5 shrink-0 text-[#2563EB] dark:text-blue-400" />
                        ) : (
                          <Folder className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                        )}
                        <span className="truncate">{folder.name}</span>
                      </span>
                      <span className="text-[10px] text-slate-400">{folder.count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Uploaded Research Papers */}
            <div>
              <div className="px-1.5 mb-1.5 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Uploaded Papers
                </span>
                <span className="text-[10px] font-medium text-[#2563EB] dark:text-blue-400">
                  + Add
                </span>
              </div>
              <div className="space-y-1.5">
                {papers.map((paper) => (
                  <button
                    key={paper.id}
                    type="button"
                    onClick={() => togglePaper(paper.id)}
                    className={`w-full text-left p-2 rounded-xl border transition-colors flex items-start gap-2 ${
                      paper.selected
                        ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-sm'
                        : 'bg-slate-100/60 dark:bg-slate-900/40 border-transparent opacity-60'
                    }`}
                  >
                    <div
                      className={`mt-0.5 w-3.5 h-3.5 rounded flex items-center justify-center shrink-0 border ${
                        paper.selected
                          ? 'bg-[#2563EB] border-[#2563EB] text-white'
                          : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                      }`}
                    >
                      {paper.selected && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        {paper.kind === 'pdf' ? (
                          <FileText className="w-3 h-3 text-slate-400 shrink-0" />
                        ) : (
                          <Globe className="w-3 h-3 text-slate-400 shrink-0" />
                        )}
                        <p className="text-[11px] font-medium text-slate-800 dark:text-slate-200 truncate">
                          {paper.title}
                        </p>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5">{paper.meta}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Subtle Status */}
          <div className="px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
            <span>Vector Index</span>
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Ready
            </span>
          </div>
        </div>

        {/* Center + Right: Chat Panel, Summary Cards, Notes Panel & Citation List */}
        <div className="sm:col-span-8 flex flex-col bg-white dark:bg-slate-900">
          {/* Top Summary Cards Strip */}
          <div className="p-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Summary Cards
              </span>
              <span className="text-[10px] text-slate-400">Auto-synthesized</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <div className="text-[10px] font-semibold text-[#2563EB] dark:text-blue-400">
                  Key Finding
                </div>
                <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-0.5 leading-snug">
                  Hybrid dense-sparse retrieval improves citation precision by 18.4%.
                </p>
              </div>
              <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <div className="text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                  Methodology
                </div>
                <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-0.5 leading-snug">
                  Cross-encoder reranking over 512-token overlapping passages.
                </p>
              </div>
            </div>
          </div>

          {/* Split: Chat Panel (Left) + Notes & Citations (Right) */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-12">
            {/* Chat Panel */}
            <div className="md:col-span-7 p-3 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800">
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  <MessageSquare className="w-3 h-3" />
                  <span>Chat Panel</span>
                </div>

                {/* User Message */}
                <div className="ml-6 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-800 dark:text-slate-100 leading-relaxed">
                  Compare the retrieval precision reported across the selected papers.
                </div>

                {/* Assistant Grounded Answer */}
                <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/50 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#2563EB] dark:text-blue-400">
                    <Sparkles className="w-3 h-3" />
                    <span>Grounded Answer</span>
                  </div>
                  <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    Dense-only baselines achieve 74.1% top-5 recall, whereas combining BM25 with cross-encoder reranking reaches 92.5%
                    <span className="inline-flex items-center justify-center ml-1 px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-[#2563EB] dark:text-blue-400 font-semibold text-[10px]">
                      1
                    </span>
                    <span className="inline-flex items-center justify-center ml-0.5 px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-[#2563EB] dark:text-blue-400 font-semibold text-[10px]">
                      2
                    </span>
                    .
                  </p>
                </div>
              </div>

              {/* Chat Input */}
              <div className="mt-3 flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60">
                <span className="text-[11px] text-slate-400 flex-1 truncate">
                  Ask a follow-up question...
                </span>
                <span className="w-6 h-6 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                  <Send className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Right Column: Notes Panel + Citation List */}
            <div className="md:col-span-5 p-3 flex flex-col gap-3 bg-slate-50/40 dark:bg-slate-950/20">
              {/* Notes Panel */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    <NotebookPen className="w-3 h-3" />
                    Notes Panel
                  </span>
                  <span className="text-[10px] text-[#2563EB] dark:text-blue-400 font-medium">
                    Saved
                  </span>
                </div>
                <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5">
                  <p className="text-[11px] font-medium text-slate-800 dark:text-slate-200">
                    Section 4.2 Review Note
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    Verify chunk overlap settings (64 vs 128 tokens) before drafting abstract.
                  </p>
                  <div className="flex items-center gap-1 pt-0.5">
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[9px] text-slate-600 dark:text-slate-300 font-medium">
                      #benchmarks
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[9px] text-slate-600 dark:text-slate-300 font-medium">
                      #draft
                    </span>
                  </div>
                </div>
              </div>

              {/* Citation List */}
              <div>
                <div className="flex items-center gap-1 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  <Quote className="w-3 h-3" />
                  <span>Citation List</span>
                </div>
                <div className="space-y-1.5">
                  <div className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-[#2563EB] dark:text-blue-400 text-[9px] font-semibold shrink-0">
                      [1]
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium text-slate-700 dark:text-slate-200 truncate">
                        Chen et al. (2025)
                      </p>
                      <p className="text-[9px] text-slate-400">Section 3.1 · Page 12</p>
                    </div>
                  </div>
                  <div className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-[#2563EB] dark:text-blue-400 text-[9px] font-semibold shrink-0">
                      [2]
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium text-slate-700 dark:text-slate-200 truncate">
                        Patel &amp; Lin (2024)
                      </p>
                      <p className="text-[9px] text-slate-400">Table 2 · Page 7</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
