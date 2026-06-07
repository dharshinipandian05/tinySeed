import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { INVESTMENT_OPTIONS } from '../data';
import { InvestmentOptionId } from '../types';

interface CompareScreenProps {
  amount: number;
  selectedOption: InvestmentOptionId | null;
  onSelectOption: (id: InvestmentOptionId) => void;
  onBack: () => void;
  onContinue: () => void;
}

export default function CompareScreen({
  amount,
  selectedOption,
  onSelectOption,
  onBack,
  onContinue
}: CompareScreenProps) {
  const [activeTab, setActiveTab] = useState<InvestmentOptionId>(
    selectedOption || 'savings'
  );

  const handleSelectOption = (id: InvestmentOptionId) => {
    setActiveTab(id);
    onSelectOption(id);
  };

  // Find active option data
  const selectedData = INVESTMENT_OPTIONS.find((opt) => opt.id === activeTab)!;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col w-full max-w-xl mx-auto"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={onBack}
          className="p-2 -ml-2 rounded-lg hover:bg-emerald-50 text-emerald-700 hover:text-emerald-950 transition-colors cursor-pointer"
          title="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Step 3 of 4</span>
      </div>

      <div className="mb-6 bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-1 block">Step 03: Compare Options</span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
          Compare Your Options
        </h2>
        <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          We computed the guaranteed vs. expected growths for your <span className="font-extrabold text-emerald-700">₹{amount.toLocaleString('en-IN')}</span> seed after 1 year.
        </p>
      </div>

      {/* Grid: Option Selector Cards with rounded-3xl and emerald border styling */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {INVESTMENT_OPTIONS.map((option) => {
          const annualRate = option.id === 'savings' ? 0.035 : option.id === 'fd' ? 0.07 : 0.12;
          const earns = Math.round(amount * annualRate);
          const totalAfterYear = amount + earns;
          const isCurrent = activeTab === option.id;

          return (
            <button
              key={option.id}
              onClick={() => handleSelectOption(option.id)}
              className={`text-left p-5 rounded-3xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                isCurrent
                  ? 'bg-emerald-50/50 border-emerald-500 ring-4 ring-emerald-100 shadow-md translate-y-[-2px]'
                  : 'bg-white hover:bg-slate-50/50 border-emerald-100 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl leading-none">{option.avatarEmoji}</span>
                  <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border ${option.riskColor}`}>
                    {option.riskLevel}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 mb-1 leading-tight">{option.name}</h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed mb-4">
                  {option.tagline}
                </p>
              </div>

              {/* Instant calculation block */}
              <div className="mt-2 pt-3 border-t border-emerald-50">
                <div className="text-[10px] text-slate-400 font-medium">In 1 Year:</div>
                <div className="text-xs font-bold text-slate-500">
                  +₹{earns.toLocaleString('en-IN')}{' '}
                  <span className="text-[10px] font-normal text-slate-400">({option.annualReturnText})</span>
                </div>
                <div className="text-emerald-700 text-lg font-black mt-0.5">
                  ₹{totalAfterYear.toLocaleString('en-IN')}
                </div>
              </div>

              {/* Radio selection check */}
              <div className="absolute right-4 top-4 text-emerald-600">
                {selectedOption === option.id ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : isCurrent ? (
                  <Circle className="w-4 h-4 text-emerald-300" />
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Option Deep-dive */}
      <motion.div
        key={selectedData.id}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-3xl p-6 md:p-8 border border-emerald-100 shadow-sm mb-6"
      >
        <div className="flex items-start gap-4 mb-4">
          <span className="text-4xl p-2 bg-emerald-50 rounded-2xl leading-none border border-emerald-100">{selectedData.avatarEmoji}</span>
          <div>
            <h4 className="text-xl font-extrabold text-slate-900">{selectedData.name}</h4>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mt-0.5">
              Annual Average: <span className="text-emerald-700 font-extrabold">{selectedData.annualReturnText}</span>
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-6 bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50">
          {selectedData.explanation}
        </p>

        {/* Comparison graph visual wrapper */}
        <div className="mb-6">
          <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Projected Profit Comparison</h5>
          <div className="space-y-3 bg-emerald-50/30 p-5 rounded-2xl border border-emerald-100/40">
            {INVESTMENT_OPTIONS.map((opt) => {
              const rate = opt.id === 'savings' ? 0.035 : opt.id === 'fd' ? 0.07 : 0.12;
              const earnings = Math.round(amount * rate);
              const barWidth = Math.max(12, Math.min(100, (rate / 0.12) * 100));

              return (
                <div key={opt.id} className="flex items-center gap-3">
                  <span className="text-base shrink-0">{opt.avatarEmoji}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center text-xs mb-1">
                      <span className="font-bold text-slate-700">{opt.name}</span>
                      <span className="font-black text-emerald-800">+₹{earnings.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${barWidth}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className={`h-full rounded-full ${
                          opt.id === activeTab ? 'bg-emerald-500' : 'bg-slate-300'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pros and Cons with clean Rounded curves */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-emerald-50/20 p-4 rounded-2xl border border-emerald-100/50">
            <h5 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span>🎉</span> Pros
            </h5>
            <ul className="space-y-2">
              {selectedData.pros.map((pro, idx) => (
                <li key={idx} className="text-xs text-slate-650 flex items-start gap-1.5 leading-relaxed">
                  <span className="text-emerald-500 font-extrabold mt-0.5 shrink-0">•</span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-amber-50/10 p-4 rounded-2xl border border-amber-100/50">
            <h5 className="text-xs font-bold text-amber-850 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
              <span>⚠️</span> Cons
            </h5>
            <ul className="space-y-2">
              {selectedData.cons.map((con, idx) => (
                <li key={idx} className="text-xs text-slate-650 flex items-start gap-1.5 leading-relaxed">
                  <span className="text-amber-500 font-extrabold mt-0.5 shrink-0">•</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Primary Action */}
      <div className="text-center">
        <button
          id="btn-select-and-simulate"
          onClick={() => {
            onSelectOption(activeTab);
            onContinue();
          }}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-lg transition-colors flex items-center justify-center gap-2 group cursor-pointer shadow-sm"
        >
          <span>Select {selectedData.name} & Test Risks</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>
        <p className="text-[11px] text-slate-400 mt-2.5">
          Step 3: Selecting this option locks it down so we can test volatile seasonal risks.
        </p>
      </div>
    </motion.div>
  );
}
