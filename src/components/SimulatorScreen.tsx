import { useState } from 'react';
import { ArrowLeft, ArrowRight, TrendingUp, TrendingDown, RefreshCw, AlertTriangle, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { INVESTMENT_OPTIONS } from '../data';
import { InvestmentOptionId } from '../types';

interface SimulatorScreenProps {
  amount: number;
  selectedOptionId: InvestmentOptionId;
  onBack: () => void;
  onInvest: (finalOutcomeRangeText: string) => void;
}

type ScenarioKey = 'good' | 'average' | 'bad';

export default function SimulatorScreen({
  amount,
  selectedOptionId,
  onBack,
  onInvest
}: SimulatorScreenProps) {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioKey>('average');
  const [isSimulating, setIsSimulating] = useState(false);

  const optionData = INVESTMENT_OPTIONS.find((opt) => opt.id === selectedOptionId)!;

  const currentOutcome = optionData.scenarios[selectedScenario];
  const returns = Math.round(amount * currentOutcome.returnRate);
  const finalAmount = amount + returns;
  const isLoss = returns < 0;

  // Since savings and FD are fixed, we determine whether this option is unaffected
  const isUnaffected = selectedOptionId === 'savings' || selectedOptionId === 'fd';

  // Compute a custom formatted summary string to pass to success screen
  const getOutcomeRangeText = () => {
    const minRate = optionData.scenarios.bad.returnRate;
    const maxRate = optionData.scenarios.good.returnRate;
    
    const minVal = Math.round(amount * (1 + minRate));
    const maxVal = Math.round(amount * (1 + maxRate));
    
    if (minVal === maxVal) {
      return `₹${minVal.toLocaleString('en-IN')} (Guaranteed)`;
    }
    return `₹${minVal.toLocaleString('en-IN')} to ₹${maxVal.toLocaleString('en-IN')}`;
  };

  const handleScenarioChange = (scenario: ScenarioKey) => {
    if (isUnaffected) return; // Do not switch scenarios for fixed rate products
    setIsSimulating(true);
    setSelectedScenario(scenario);
    setTimeout(() => {
      setIsSimulating(false);
    }, 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col w-full max-w-md mx-auto"
    >
      {/* Navigation Header */}
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={onBack}
          className="p-2 -ml-2 rounded-lg hover:bg-emerald-50 text-emerald-700 hover:text-emerald-950 transition-colors cursor-pointer"
          title="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Step 4 of 4</span>
      </div>

      {/* Main Beautiful Card */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-100 flex flex-col gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-2 block">Step 04: Risk Test</span>
          <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight leading-tight">
            {isUnaffected ? 'Simulated Yield' : 'What if markets change?'}
          </h2>
          <p className="mt-2 text-sm text-slate-500 leading-relaxed">
            {isUnaffected 
              ? `Your yield is fixed and guaranteed. Changes in the economy will not impact your simulated outcomes.`
              : `Stock markets grow or swing depending on weather conditions. Switch seasons below to see how they fluctuate.`}
          </p>
        </div>

        {/* Portfolio Simulated outcome display */}
        <div className="flex flex-col items-center justify-center py-6 bg-emerald-50/50 rounded-2xl border border-emerald-100/50">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Projected Balance in 1 Year</span>
          <motion.div
            animate={isSimulating ? { scale: [1, 1.05, 1], opacity: [0.7, 1] } : {}}
            transition={{ duration: 0.3 }}
            className="flex items-baseline text-slate-900 font-extrabold text-4xl"
          >
            <span className="text-2xl mr-1 text-slate-400 font-normal">₹</span>
            <span className="tracking-tight">{finalAmount.toLocaleString('en-IN')}</span>
          </motion.div>
          
          <div className="mt-2.5 inline-flex items-center gap-1 bg-white px-3 py-1 rounded-full text-xs font-bold border border-emerald-100 shadow-sm">
            {isLoss ? (
              <span className="text-rose-600 flex items-center gap-1">
                <TrendingDown className="w-3.5 h-3.5" />
                Lost ₹{Math.abs(returns)}
              </span>
            ) : returns > 0 ? (
              <span className="text-emerald-700 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                Grew by +₹{returns} (+{(currentOutcome.returnRate * 100).toFixed(1)}%)
              </span>
            ) : (
              <span className="text-slate-500">No Change (₹0)</span>
            )}
          </div>
        </div>

        {/* Interactive Weather Controller ONLY for Index Fund */}
        {!isUnaffected ? (
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Select Market Weather
            </label>
            <div className="grid grid-cols-3 gap-2 bg-slate-50 p-1 rounded-xl mb-4 border border-slate-105">
              {(['good', 'average', 'bad'] as ScenarioKey[]).map((scenarioKey) => {
                const isActive = selectedScenario === scenarioKey;
                const activeColor = {
                  good: 'bg-emerald-600 text-white font-bold',
                  average: 'bg-indigo-600 text-white font-bold',
                  bad: 'bg-rose-600 text-white font-bold'
                }[scenarioKey];

                const label = {
                  good: '🌈 Good',
                  average: '⛅ Average',
                  bad: '🌧️ Bad'
                }[scenarioKey];

                return (
                  <button
                    key={scenarioKey}
                    onClick={() => handleScenarioChange(scenarioKey)}
                    className={`py-2 px-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isActive ? activeColor : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Weather narration */}
            <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-100 text-xs text-amber-900 leading-relaxed mb-1">
              <div className="font-extrabold flex items-center gap-1 mb-1 text-amber-950 uppercase tracking-wider text-[10px]">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Market Fluctuations Simulated</span>
              </div>
              "{currentOutcome.description}"
            </div>
          </div>
        ) : (
          /* Unaffected block for Guaranteed options */
          <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start gap-3 text-left">
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-slate-950">Guaranteed & Unaffected by Market Change</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Your investment is locked. Whether the stock market booms or crashes, your seed accumulates steady returns unaffected by economic turbulence.
              </p>
            </div>
          </div>
        )}

        {/* Primary CTA Button */}
        <button
          id="btn-confirm-mock-investment"
          onClick={() => onInvest(getOutcomeRangeText())}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-lg transition-colors flex items-center justify-center gap-2 group cursor-pointer shadow-sm"
        >
          <span>Plant My Seed Now</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
