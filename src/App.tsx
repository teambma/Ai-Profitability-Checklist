import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Circle, 
  Info, 
  ChevronRight, 
  ChevronLeft, 
  BarChart3, 
  AlertCircle,
  TrendingUp,
  ArrowRight,
  RefreshCcw
} from 'lucide-react';
import { quizData, Category, Question } from './data/quizData';

// --- Components ---

const Tooltip = ({ text, children }: { text: string; children: React.ReactNode }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative inline-block">
      <div 
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onClick={() => setIsVisible(!isVisible)}
        className="cursor-help"
      >
        {children}
      </div>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            className="absolute z-50 w-64 p-3 mt-2 text-xs leading-relaxed text-white bg-zinc-900 rounded-lg shadow-xl -left-1/2 translate-x-1/4 md:left-full md:ml-2 md:mt-0 md:-translate-y-1/2 md:top-1/2 md:translate-x-0"
          >
            <div className="absolute w-2 h-2 rotate-45 bg-zinc-900 -top-1 left-1/2 -translate-x-1/2 md:top-1/2 md:-left-1 md:-translate-y-1/2" />
            {text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProgressBar = ({ current, total }: { current: number; total: number }) => {
  const percentage = (current / total) * 100;
  return (
    <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        className="h-full bg-brand-blue"
      />
    </div>
  );
};

const Logo = ({ className = "", light = false }: { className?: string; light?: boolean }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="relative w-12 h-12 flex items-center justify-center">
      {/* Outer Glow/Ring */}
      <div className={`absolute inset-0 border-2 border-brand-gold rounded-xl rotate-45 opacity-20 ${light ? 'border-white' : ''}`} />
      
      {/* Brain/Formula Icon */}
      <div className="relative z-10 flex w-full h-full p-2">
        <div className="w-full h-full flex items-center justify-center bg-brand-blue rounded-lg shadow-lg overflow-hidden border border-brand-gold/30">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
          <span className="text-white font-bold text-xl tracking-tighter">Ai</span>
        </div>
      </div>
      
      {/* Accent Dots */}
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-brand-gold rounded-full border-2 border-white shadow-sm" />
    </div>
    <div className="flex flex-col -space-y-1">
      <span className={`text-2xl font-black tracking-tighter ${light ? 'text-white' : 'text-brand-blue'}`}>
        AGF
      </span>
      <span className={`text-[9px] font-bold uppercase tracking-[0.3em] ${light ? 'text-brand-gold-light' : 'text-brand-gold'}`}>
        Golden Formula
      </span>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [showResults, setShowResults] = useState(false);

  const totalQuestions = useMemo(() => 
    quizData.reduce((acc, cat) => acc + cat.questions.length, 0), 
  []);

  const answeredCount = useMemo(() => 
    Object.keys(answers).length, 
  [answers]);

  const currentCategory = quizData[currentCategoryIndex];

  const handleToggle = (questionId: string) => {
    setAnswers(prev => {
      const next = { ...prev };
      if (next[questionId]) {
        delete next[questionId];
      } else {
        next[questionId] = true;
      }
      return next;
    });
  };

  const nextCategory = () => {
    if (currentCategoryIndex < quizData.length - 1) {
      setCurrentCategoryIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setShowResults(true);
    }
  };

  const prevCategory = () => {
    if (currentCategoryIndex > 0) {
      setCurrentCategoryIndex(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentCategoryIndex(0);
    setShowResults(false);
  };

  // Results calculation
  const categoryScores = useMemo(() => {
    return quizData.map(cat => {
      const answeredInCat = cat.questions.filter(q => answers[q.id]).length;
      return {
        title: cat.title,
        score: (answeredInCat / cat.questions.length) * 100,
        count: answeredInCat,
        total: cat.questions.length
      };
    });
  }, [answers]);

  const overallScore = useMemo(() => {
    return (answeredCount / totalQuestions) * 100;
  }, [answeredCount, totalQuestions]);

  if (showResults) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] text-zinc-900 font-sans selection:bg-brand-blue/10">
        <div className="max-w-4xl mx-auto px-6 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            <header className="text-center space-y-4">
              <div className="inline-flex items-center justify-center mb-4">
                <Logo className="scale-150" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900">Your Profitability Diagnostic</h1>
              <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
                Based on your input, here is where your business stands. The gaps below represent direct opportunities for AI-driven growth.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-zinc-100">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <TrendingUp className="text-brand-blue" size={20} />
                  Category Breakdown
                </h2>
                <div className="space-y-8">
                  {categoryScores.map((cat, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between text-sm font-medium">
                        <span className="text-zinc-600">{cat.title}</span>
                        <span className={cat.score === 100 ? "text-brand-blue" : "text-zinc-400"}>
                          {cat.count}/{cat.total}
                        </span>
                      </div>
                      <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${cat.score}%` }}
                          transition={{ delay: 0.2 + idx * 0.1 }}
                          className={`h-full ${cat.score === 100 ? 'bg-brand-blue' : 'bg-zinc-300'}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-900 rounded-3xl p-8 text-white flex flex-col justify-between shadow-xl">
                <div>
                  <h3 className="text-zinc-400 text-sm font-medium uppercase tracking-wider mb-2">Diagnostic Score</h3>
                  <div className="text-6xl font-bold mb-1">{answeredCount}<span className="text-2xl text-zinc-500 font-normal">/40</span></div>
                  <div className="text-brand-blue text-sm font-bold mb-6">{Math.round(overallScore)}% Readiness</div>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {overallScore > 80 
                      ? "Your business is highly optimized. You're ready for advanced AI scaling." 
                      : overallScore > 50 
                      ? "You have a solid foundation, but significant 'leaks' are costing you money daily." 
                      : "Critical infrastructure is missing. You are likely leaving 30-50% of potential revenue on the table."}
                  </p>
                </div>
                <button 
                  onClick={resetQuiz}
                  className="mt-8 flex items-center justify-center gap-2 w-full py-4 bg-white text-zinc-900 rounded-2xl font-semibold hover:bg-zinc-100 transition-colors"
                >
                  <RefreshCcw size={18} />
                  Retake Diagnostic
                </button>
              </div>
            </div>

            <div className="bg-brand-blue/5 rounded-3xl p-8 border border-brand-blue/10">
              <h3 className="text-xl font-semibold text-brand-blue mb-4 flex items-center gap-2">
                <AlertCircle size={20} />
                Immediate Next Steps
              </h3>
              <ul className="space-y-4">
                {categoryScores.filter(c => c.score < 100).slice(0, 3).map((cat, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-blue text-white flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </div>
                    <p className="text-zinc-700">
                      Focus on <span className="font-bold">{cat.title}</span>. You're currently missing {cat.total - cat.count} key optimizations in this area.
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* What your score means */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-zinc-900 px-2">What your score means</h3>
              <div className="space-y-3">
                <div className={`flex rounded-xl overflow-hidden border ${answeredCount >= 32 ? 'border-brand-blue/20 bg-white shadow-sm' : 'border-zinc-100 bg-zinc-50/50 opacity-60'}`}>
                  <div className={`w-20 flex items-center justify-center text-white font-bold text-xl ${answeredCount >= 32 ? 'bg-brand-blue' : 'bg-zinc-400'}`}>32–40</div>
                  <div className="p-4 flex-grow">
                    <h4 className={`font-bold ${answeredCount >= 32 ? 'text-brand-blue' : 'text-zinc-500'}`}>Strong foundation — now connect the dots</h4>
                    <p className="text-sm text-zinc-500">Good systems in most areas. The opportunity is linking them so they compound instead of running separately.</p>
                  </div>
                </div>
                <div className={`flex rounded-xl overflow-hidden border ${answeredCount >= 22 && answeredCount <= 31 ? 'border-brand-gold/20 bg-white shadow-sm' : 'border-zinc-100 bg-zinc-50/50 opacity-60'}`}>
                  <div className={`w-20 flex items-center justify-center text-white font-bold text-xl ${answeredCount >= 22 && answeredCount <= 31 ? 'bg-brand-gold' : 'bg-zinc-400'}`}>22–31</div>
                  <div className="p-4 flex-grow">
                    <h4 className={`font-bold ${answeredCount >= 22 && answeredCount <= 31 ? 'text-brand-gold' : 'text-zinc-500'}`}>Real upside sitting right there</h4>
                    <p className="text-sm text-zinc-500">Solid in places, leaking in others. One or two fixes in your lowest-scoring sections will move the needle fast.</p>
                  </div>
                </div>
                <div className={`flex rounded-xl overflow-hidden border ${answeredCount >= 12 && answeredCount <= 21 ? 'border-brand-gold/30 bg-white shadow-sm' : 'border-zinc-100 bg-zinc-50/50 opacity-60'}`}>
                  <div className={`w-20 flex items-center justify-center text-white font-bold text-xl ${answeredCount >= 12 && answeredCount <= 21 ? 'bg-brand-gold/80' : 'bg-zinc-400'}`}>12–21</div>
                  <div className="p-4 flex-grow">
                    <h4 className={`font-bold ${answeredCount >= 12 && answeredCount <= 21 ? 'text-brand-gold/80' : 'text-zinc-500'}`}>Multiple leaks — this is costing you monthly</h4>
                    <p className="text-sm text-zinc-500">Your business is working harder than it needs to. The good news: these gaps are fixable, not structural.</p>
                  </div>
                </div>
                <div className={`flex rounded-xl overflow-hidden border ${answeredCount <= 11 ? 'border-red-200 bg-white shadow-sm' : 'border-zinc-100 bg-zinc-50/50 opacity-60'}`}>
                  <div className={`w-20 flex items-center justify-center text-white font-bold text-xl ${answeredCount <= 11 ? 'bg-red-500' : 'bg-zinc-400'}`}>0–11</div>
                  <div className="p-4 flex-grow">
                    <h4 className={`font-bold ${answeredCount <= 11 ? 'text-red-500' : 'text-zinc-500'}`}>Urgent — this compounds every day you wait</h4>
                    <p className="text-sm text-zinc-500">Manual effort is holding the business together. That works until it doesn't. Something needs to change now.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial */}
            <div className="relative p-8 bg-[#F8FAFC] rounded-2xl border-l-4 border-brand-gold">
              <div className="absolute top-4 left-4 text-[#E2E8F0]">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H13.017V21H14.017ZM6.017 21L6.017 18C6.017 16.8954 6.91243 16 8.017 16H11.017C11.5693 16 12.017 15.5523 12.017 15V9C12.017 8.44772 11.5693 8 11.017 8H8.017C7.46472 8 7.017 8.44772 7.017 9V12C7.017 12.5523 6.56928 13 6.017 13H5.017V21H6.017Z" />
                </svg>
              </div>
              <div className="relative z-10 space-y-4">
                <p className="text-zinc-600 italic leading-relaxed">
                  "I was skeptical, but the AGF team delivered. The Audit uncovered three <span className="underline decoration-zinc-400">major</span> opportunities we had completely missed. We implemented one of them and saw a 40% increase in qualified leads within 60 days. It's the best investment we've made all year."
                </p>
                <div>
                  <div className="font-bold text-zinc-900">Sarah Jones</div>
                  <div className="text-sm text-zinc-500">
                    Professional Services <span className="underline decoration-zinc-300">Firm</span> · Dallas, TX · Completed the AI Profitability Audit
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-brand-blue/10">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-bottom border-zinc-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest hidden sm:inline">Progress</span>
            <div className="w-32 sm:w-48">
              <ProgressBar current={answeredCount} total={totalQuestions} />
            </div>
            <span className="text-xs font-bold text-zinc-900 w-8 text-right">{Math.round((answeredCount / totalQuestions) * 100)}%</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <AnimatePresence mode="wait">
          {currentCategoryIndex === 0 && answeredCount === 0 ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8 mb-16"
            >
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 leading-[0.9]">
                  AI Profitability <br />
                  <span className="text-brand-blue italic font-serif">Checklist</span>
                </h1>
                <div className="space-y-6 max-w-2xl">
                  <p className="text-xl text-zinc-600 font-medium">
                    Find out exactly where your business is leaving money on the table and what to do about it.
                  </p>
                  <p className="text-zinc-500 leading-relaxed">
                    This isn't a generic AI overview. It's a working diagnostic, the same framework we run through with every client before we touch anything. Work through it honestly. Most business owners find two or three things they didn't realise were costing them real money.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => {}} // Just scroll down or start
                className="group flex items-center gap-3 px-8 py-4 bg-brand-blue text-white rounded-2xl font-semibold hover:bg-brand-blue/90 transition-all hover:gap-5 shadow-lg shadow-brand-blue/20"
              >
                Start Diagnostic
                <ArrowRight size={20} />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <motion.div
          key={currentCategory.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-12"
        >
          <div className="space-y-2">
            <span className="text-xs font-bold text-brand-gold uppercase tracking-[0.2em]">Category {currentCategoryIndex + 1} of {quizData.length}</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{currentCategory.title}</h2>
            <p className="text-zinc-500 font-medium">{currentCategory.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {currentCategory.questions.map((question) => (
              <div 
                key={question.id}
                onClick={() => handleToggle(question.id)}
                className={`group relative flex items-start gap-4 p-6 rounded-3xl border transition-all cursor-pointer ${
                  answers[question.id] 
                    ? 'bg-brand-blue/5 border-brand-blue/20' 
                    : 'bg-white border-zinc-100 hover:border-zinc-300 shadow-sm'
                }`}
              >
                <div className="mt-1">
                  {answers[question.id] ? (
                    <CheckCircle2 className="text-brand-blue" size={24} />
                  ) : (
                    <Circle className="text-zinc-200 group-hover:text-zinc-300" size={24} />
                  )}
                </div>
                <div className="flex-grow pr-8">
                  <p className={`text-lg font-medium transition-colors ${
                    answers[question.id] ? 'text-brand-blue font-semibold' : 'text-zinc-700'
                  }`}>
                    {question.text}
                  </p>
                </div>
                <div className="absolute right-6 top-6" onClick={(e) => e.stopPropagation()}>
                  <Tooltip text={question.tooltip}>
                    <div className="p-1 rounded-full bg-zinc-50 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 transition-colors">
                      <Info size={16} />
                    </div>
                  </Tooltip>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-8 border-t border-zinc-100">
            <button
              onClick={prevCategory}
              disabled={currentCategoryIndex === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-colors ${
                currentCategoryIndex === 0 
                  ? 'text-zinc-300 cursor-not-allowed' 
                  : 'text-zinc-600 hover:bg-zinc-50'
              }`}
            >
              <ChevronLeft size={20} />
              Previous
            </button>
            <button
              onClick={nextCategory}
              className="flex items-center gap-2 px-8 py-3 bg-brand-blue text-white rounded-2xl font-semibold hover:bg-brand-blue/90 transition-colors shadow-lg shadow-brand-blue/20"
            >
              {currentCategoryIndex === quizData.length - 1 ? 'See Results' : 'Next Category'}
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </main>

      <footer className="bg-zinc-900 py-20 mt-20">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center gap-8">
          <Logo light className="scale-110" />
          <div className="h-px w-24 bg-zinc-800" />
          <p className="text-sm text-zinc-500 max-w-md">
            Helping businesses unlock hidden revenue through strategic AI implementation and process optimization.
          </p>
          <p className="text-xs text-zinc-600 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} AI Profitability Checklist. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
