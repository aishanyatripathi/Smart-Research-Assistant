import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookMarked,
  Check,
  FileUp,
  FolderKanban,
  LayoutGrid,
  MessageSquareText,
  Play,
  Quote,
  Sparkles,
} from 'lucide-react';
import { BrandLogo, Navbar } from './home/Navbar';
import { DashboardIllustration } from './home/DashboardIllustration';
import {
  AskQuestionsIllustration,
  ExportInsightsIllustration,
  OrganizeNotesIllustration,
  UploadSourcesIllustration,
} from './home/StepIllustrations';
import { WorkspacePreview } from './home/WorkspacePreview';
import { DemoModal, PricingModal } from './home/DemoModal';

interface HomePageProps {
  onNavigateAuth: () => void;
  onNavigateProfile: () => void;
  onNavigateWorkspace: () => void;
}

const FEATURES = [
  {
    title: 'AI Chat with Documents',
    description:
      'Ask complex questions across your uploaded library and receive concise answers grounded directly in your materials.',
    icon: MessageSquareText,
  },
  {
    title: 'Smart Summaries',
    description:
      'Distill lengthy journal articles, reports, and lecture transcripts into structured key takeaways in seconds.',
    icon: Sparkles,
  },
  {
    title: 'Citation Generation',
    description:
      'Verify every claim with inline page references and export formatted APA, MLA, or BibTeX citations cleanly.',
    icon: Quote,
  },
  {
    title: 'PDF & Website Import',
    description:
      'Bring PDFs, Word documents, Markdown notes, and live web pages into one searchable corpus without manual formatting.',
    icon: FileUp,
  },
  {
    title: 'Research Workspace',
    description:
      'Review sources, draft literature notes, and compare findings side by side inside a distraction-free workspace.',
    icon: LayoutGrid,
  },
  {
    title: 'Notebook Organization',
    description:
      'Group sources into dedicated folders and project notebooks so teams and coursework stay neatly structured.',
    icon: FolderKanban,
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Upload Sources',
    description: 'Add PDFs, research papers, websites, and notes to your project notebook.',
    Illustration: UploadSourcesIllustration,
  },
  {
    step: '02',
    title: 'Organize Notes',
    description: 'Group readings into folders, highlight passages, and tag key evidence.',
    Illustration: OrganizeNotesIllustration,
  },
  {
    step: '03',
    title: 'Ask Questions',
    description: 'Query across every document and inspect answers backed by inline citations.',
    Illustration: AskQuestionsIllustration,
  },
  {
    step: '04',
    title: 'Export Insights',
    description: 'Download structured briefs, study notes, and citation lists for your work.',
    Illustration: ExportInsightsIllustration,
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Faster literature review',
    detail: 'Synthesize dozens of papers and compare methodologies in minutes instead of days.',
  },
  {
    title: 'Better organization',
    detail: 'Keep sources, highlights, tags, and working drafts connected inside structured notebooks.',
  },
  {
    title: 'Reliable citations',
    detail: 'Trace every generated statement back to the exact document, section, and page number.',
  },
  {
    title: 'AI-powered understanding',
    detail: 'Clarify dense technical concepts and surface cross-document patterns without guesswork.',
  },
  {
    title: 'Secure workspace',
    detail: 'Your uploaded documents remain private to your workspace and are never used to train public models.',
  },
];

const TRUSTED_ORGS = [
  {
    name: 'Northbridge University',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3 2 8l10 5 10-5-10-5Z" />
        <path d="M6 10.5v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
      </svg>
    ),
  },
  {
    name: 'Meridian Institute',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4v16M4 12h16" />
      </svg>
    ),
  },
  {
    name: 'Oakwood Labs',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M9 9h6v6H9z" />
      </svg>
    ),
  },
  {
    name: 'Vanguard Systems',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 17 10 7l4 6 6-8" />
      </svg>
    ),
  },
  {
    name: 'Helios Research',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <polygon points="12 3 20 8 20 16 12 21 4 16 4 8" />
      </svg>
    ),
  },
];

const GoogleMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const GitHubMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateAuth,
  onNavigateWorkspace,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('sra-theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('sra-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('sra-theme', 'light');
    }
  }, [isDark]);

  const fadeInProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.35, ease: 'easeOut' as const },
      };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Sticky Navigation Bar */}
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onLogin={onNavigateAuth}
        onSignUp={onNavigateAuth}
        onOpenPricing={() => setIsPricingOpen(true)}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white dark:bg-slate-950 pt-14 pb-20 sm:pt-20 sm:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Copy */}
              <motion.div
                {...(prefersReducedMotion
                  ? {}
                  : {
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      transition: { duration: 0.35, ease: 'easeOut' },
                    })}
                className="lg:col-span-5 space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300">
                  <BookMarked className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Academic &amp; Team Research Workspace</span>
                </div>

                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                  Research Faster. Learn Smarter.
                </h1>

                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                  Upload PDFs, websites and documents, ask questions, generate summaries, organize research and collaborate from one workspace.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onNavigateAuth}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                  >
                    <span>Get Started Free</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsDemoOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <Play className="w-3.5 h-3.5 text-[#2563EB] fill-current" />
                    <span>Watch Demo</span>
                  </button>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  No credit card required · Free for individual researchers and students
                </p>
              </motion.div>

              {/* Right Dashboard Illustration */}
              <motion.div
                {...(prefersReducedMotion
                  ? {}
                  : {
                      initial: { opacity: 0, y: 14 },
                      animate: { opacity: 1, y: 0 },
                      transition: { duration: 0.4, delay: 0.08, ease: 'easeOut' },
                    })}
                className="lg:col-span-7"
              >
                <DashboardIllustration />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="border-y border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mb-6">
              Used by Students, Researchers, Developers and Professionals.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
              {TRUSTED_ORGS.map((org) => (
                <div
                  key={org.name}
                  className="inline-flex items-center gap-2 text-slate-400 dark:text-slate-500 grayscale"
                >
                  {org.mark}
                  <span className="text-sm font-semibold tracking-tight">{org.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 sm:py-24 bg-white dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInProps} className="max-w-2xl mb-14">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Built for deep reading and structured synthesis
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                Everything needed to move from raw sources to verified conclusions in one calm workspace.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={feature.title}
                    {...(prefersReducedMotion
                      ? {}
                      : {
                          initial: { opacity: 0, y: 12 },
                          whileInView: { opacity: 1, y: 0 },
                          viewport: { once: true, amount: 0.15 },
                          transition: { duration: 0.3, delay: index * 0.04, ease: 'easeOut' },
                        })}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(15,23,42,0.07)] dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/70 text-[#2563EB] dark:text-blue-400 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                      {feature.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section
          id="how-it-works"
          className="py-20 sm:py-24 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInProps} className="max-w-2xl mb-14">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                How it works
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                A clear, repeatable workflow from initial source collection to citation-ready insights.
              </p>
            </motion.div>

            <div className="relative">
              {/* Subtle horizontal connector line on desktop */}
              <div
                className="hidden lg:block absolute top-16 left-12 right-12 h-px bg-slate-200 dark:bg-slate-800"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                {HOW_IT_WORKS_STEPS.map(({ step, title, description, Illustration }, index) => (
                  <motion.div
                    key={step}
                    {...(prefersReducedMotion
                      ? {}
                      : {
                          initial: { opacity: 0, y: 12 },
                          whileInView: { opacity: 1, y: 0 },
                          viewport: { once: true, amount: 0.15 },
                          transition: { duration: 0.3, delay: index * 0.05, ease: 'easeOut' },
                        })}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-[#2563EB] dark:text-blue-400 text-xs font-semibold">
                        Step {step}
                      </span>
                    </div>

                    <Illustration />

                    <div>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="why-choose-us" className="py-20 sm:py-24 bg-white dark:bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left: Workspace Screenshot Preview */}
              <motion.div {...fadeInProps} className="lg:col-span-6">
                <WorkspacePreview />
              </motion.div>

              {/* Right: Bullet List */}
              <motion.div {...fadeInProps} className="lg:col-span-6 space-y-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                    Designed for rigorous academic and enterprise research
                  </h2>
                  <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                    Built around clarity, provenance, and speed so you can trust every insight you reference.
                  </p>
                </div>

                <ul className="space-y-4">
                  {WHY_CHOOSE_ITEMS.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-blue-50 dark:bg-blue-950 text-[#2563EB] dark:text-blue-400 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Authentication CTA Section */}
        <section className="py-20 sm:py-24 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <motion.div
              {...fadeInProps}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 sm:p-10 shadow-[0_8px_30px_rgba(15,23,42,0.06)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.4)] text-center"
            >
              <div className="mx-auto mb-4 flex justify-center">
                <BrandLogo className="w-10 h-10" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Start organizing your research today
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
                Create your personal or team workspace in seconds. Upload your first paper and ask grounded questions right away.
              </p>

              {/* Primary & Secondary Buttons */}
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <button
                  type="button"
                  onClick={onNavigateAuth}
                  className="w-full sm:flex-1 py-2.5 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                >
                  Sign Up
                </button>
                <button
                  type="button"
                  onClick={onNavigateAuth}
                  className="w-full sm:flex-1 py-2.5 px-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  Login
                </button>
              </div>

              {/* Divider */}
              <div className="my-5 flex items-center gap-3 max-w-md mx-auto">
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
                <span className="text-xs text-slate-400">or continue with</span>
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
              </div>

              {/* OAuth Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
                <button
                  type="button"
                  onClick={onNavigateAuth}
                  className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <GoogleMark />
                  <span>Continue with Google</span>
                </button>
                <button
                  type="button"
                  onClick={onNavigateAuth}
                  className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <GitHubMark />
                  <span>Continue with GitHub</span>
                </button>
              </div>

              {/* Helpful Prompt Links */}
              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-xs text-slate-500 dark:text-slate-400">
                <button
                  type="button"
                  onClick={onNavigateAuth}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Already have an account?{' '}
                  <span className="font-medium text-[#2563EB] dark:text-blue-400">Log in</span>
                </button>
                <button
                  type="button"
                  onClick={onNavigateAuth}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  New here?{' '}
                  <span className="font-medium text-[#2563EB] dark:text-blue-400">
                    Create your workspace
                  </span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Four-Column Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                Product
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a href="#features" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsPricingOpen(true)}
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Pricing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onNavigateWorkspace}
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Workspace
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsDemoOpen(true)}
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Product Walkthrough
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a href="#how-it-works" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Citation Guide
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    PDF &amp; Web Import
                  </a>
                </li>
                <li>
                  <a href="#why-choose-us" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Research Workflows
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a href="#why-choose-us" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#why-choose-us" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Academic Partners
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onNavigateAuth}
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                Legal
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a href="#why-choose-us" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#why-choose-us" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#why-choose-us" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    Security &amp; Data Handling
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="w-6 h-6" />
              <span>© 2026 Smart Research Assistant</span>
            </div>
            <p>Built for modern research workflows.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <DemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        onStartFree={onNavigateAuth}
        onOpenWorkspace={onNavigateWorkspace}
      />
      <PricingModal
        isOpen={isPricingOpen}
        onClose={() => setIsPricingOpen(false)}
        onStartFree={onNavigateAuth}
      />
    </div>
  );
};
