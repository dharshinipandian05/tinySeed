import { useState } from 'react';
import { ArrowLeft, BookOpen, ChevronRight, XIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { LEARNING_ARTICLES } from '../data';

interface LearningCenterProps {
  onClose: () => void;
}

export default function LearningCenter({ onClose }: LearningCenterProps) {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const activeArticle = LEARNING_ARTICLES.find((art) => art.id === selectedArticleId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col w-full max-w-xl mx-auto"
    >
      {/* Detail view of active Article */}
      {activeArticle ? (
        <div className="flex flex-col">
          {/* Back to list */}
          <button
            onClick={() => setSelectedArticleId(null)}
            className="self-start inline-flex items-center gap-1.5 p-1.5 rounded-lg hover:bg-emerald-50 text-emerald-700 hover:text-emerald-950 transition-colors mb-4 font-bold text-xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to chapters</span>
          </button>

          <div className="bg-white rounded-3xl p-6 md:p-8 border border-emerald-100 shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-4 mb-5 pb-5 border-b border-emerald-50">
              <span className="text-4xl p-2 bg-emerald-50 rounded-2xl leading-none border border-emerald-100">{activeArticle.emoji}</span>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 block">tinyseed chapter</span>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-tight">
                  {activeArticle.title}
                </h3>
              </div>
            </div>

            {/* Content paragraphs */}
            <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed text-left">
              {activeArticle.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Highlight takeaway capsule */}
            <div className="mt-8 p-5 bg-emerald-50 rounded-2xl border border-emerald-100/50 text-left">
              <h5 className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                🌱 Takeaway Lesson
              </h5>
              <p className="text-sm font-semibold text-emerald-900 leading-relaxed">
                {activeArticle.takeaway}
              </p>
            </div>
          </div>

          <button
            onClick={() => setSelectedArticleId(null)}
            className="w-full mt-6 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-base transition-colors cursor-pointer shadow-sm"
          >
            All Done - Back to chapters
          </button>
        </div>
      ) : (
        /* List overview of chapters */
        <div className="flex flex-col">
          {/* Header Card */}
          <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm mb-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
                  <BookOpen className="w-5 h-5" />
                </span>
                <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                  Learning Center
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-emerald-50 text-emerald-600 hover:text-emerald-950 transition-colors cursor-pointer"
                title="Close learning center"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed text-left">
              Investing is simpler than television makes it look. Learn the raw, zero-jargon principles of growing small seeds into massive forests over time.
            </p>
          </div>

          {/* Chapters list in rounded cards */}
          <div className="flex flex-col gap-3">
            {LEARNING_ARTICLES.map((article) => (
              <button
                key={article.id}
                onClick={() => setSelectedArticleId(article.id)}
                className="text-left p-5 bg-white border border-emerald-50 hover:border-emerald-400 rounded-3xl transition-all flex items-center justify-between group cursor-pointer shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl p-2 bg-slate-50 border border-slate-150/40 rounded-2xl shrink-0 group-hover:scale-110 transition-transform leading-none font-sans">
                    {article.emoji}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-base group-hover:text-emerald-700 transition-colors leading-tight">
                      {article.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1.5 line-clamp-1 leading-normal">
                      {article.summary}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-600 transition-colors shrink-0 ml-2" />
              </button>
            ))}
          </div>

          <button
            onClick={onClose}
            className="w-full mt-6 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-base transition-colors cursor-pointer shadow-sm"
          >
            Return to TinySeed App
          </button>
        </div>
      )}
    </motion.div>
  );
}
