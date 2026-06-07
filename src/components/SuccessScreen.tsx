import { BookOpen, Check, RefreshCw, Sprout } from 'lucide-react';
import { motion } from 'motion/react';
import { INVESTMENT_OPTIONS } from '../data';
import { InvestmentOptionId } from '../types';

interface SuccessScreenProps {
  amount: number;
  selectedOptionId: InvestmentOptionId;
  outcomeRangeText: string;
  onReset: () => void;
  onOpenLearning: () => void;
}

export default function SuccessScreen({
  amount,
  selectedOptionId,
  outcomeRangeText,
  onReset,
  onOpenLearning
}: SuccessScreenProps) {
  const optionData = INVESTMENT_OPTIONS.find((opt) => opt.id === selectedOptionId)!;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-6 w-full max-w-md mx-auto"
    >
      {/* Top Graphic celebration in white rounded-3xl */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-100 flex flex-col items-center text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-4 block">Simulation Successful</span>
        
        <div className="relative inline-flex items-center justify-center mb-5">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="absolute inset-0 bg-emerald-50 rounded-full scale-125 opacity-70"
          />
          <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center text-white relative shadow-sm">
            <Check className="w-8 h-8" />
          </div>
        </div>

        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Pristine Start!
        </h2>
        <p className="text-slate-500 text-sm mt-2 max-w-xs leading-relaxed">
          Your first mock investment seed has been planted. Here is your simulation receipt for <strong>{optionData.name}</strong>.
        </p>
      </div>

      {/* Seed Receipt Card in rounded-3xl */}
      <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm flex flex-col gap-4">
        <div className="border-b border-dashed border-emerald-100 pb-3 flex justify-between items-center">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Receipt Receipt</span>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">CONFIRMED</span>
        </div>

        {/* Fact Lines */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-slate-400">Total Seed Principal</span>
            <span className="text-sm font-black text-slate-800">₹{amount.toLocaleString('en-IN')}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-slate-400">Chosen Vehicle</span>
            <span className="text-sm font-bold text-slate-800 flex items-center gap-1">
              <span className="text-lg leading-none">{optionData.avatarEmoji}</span>
              <span>{optionData.name}</span>
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-slate-400">Assigned Risk</span>
            <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border ${optionData.riskColor}`}>
              {optionData.riskLevel}
            </span>
          </div>

          <div className="flex justify-between items-start pt-3 border-t border-emerald-50">
            <span className="text-xs font-bold text-slate-500 mt-1">1-Year Mock Outcome:</span>
            <div className="text-right">
              <span className="text-lg font-black text-emerald-700 block">{outcomeRangeText}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">(Weather range under stress test)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Risk Lesson Footer */}
      <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm text-left">
        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1.5 mb-2">
          <Sprout className="w-3.5 h-3.5" />
          <span>Core Investing Lesson</span>
        </p>
        <p className="text-xs text-slate-500 leading-relaxed">
          Safe soils like a <strong>Savings Account</strong> never surprise you, but they can't outgrow annual cost inflation. Volatile soils like an <strong>Index Fund</strong> offer amazing growth potential but demand calm patience to weather seasonal storms.
        </p>
      </div>

      {/* Action Footers */}
      <div className="flex flex-col gap-3">
        <button
          id="btn-read-learning"
          onClick={onOpenLearning}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-base transition-colors flex items-center justify-center gap-2 group cursor-pointer shadow-sm"
        >
          <BookOpen className="w-5 h-5 text-emerald-100" />
          <span>Go to Learning Center</span>
        </button>

        <button
          id="btn-play-again"
          onClick={onReset}
          className="w-full py-3 bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-900 font-bold rounded-2xl text-xs transition-colors flex items-center justify-center gap-2 border border-slate-100 hover:border-emerald-100 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
          <span>Plant Another Seed (Reset)</span>
        </button>
      </div>
    </motion.div>
  );
}
