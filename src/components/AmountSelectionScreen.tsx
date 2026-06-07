import { useState, ChangeEvent } from 'react';
import { ArrowLeft, ArrowRight, Coins } from 'lucide-react';
import { motion } from 'motion/react';

interface AmountSelectionScreenProps {
  initialAmount: number;
  onBack: () => void;
  onContinue: (amount: number) => void;
}

export default function AmountSelectionScreen({
  initialAmount,
  onBack,
  onContinue
}: AmountSelectionScreenProps) {
  const [amount, setAmount] = useState<number>(initialAmount);
  const [customValue, setCustomValue] = useState<string>(initialAmount.toString());
  const [errorText, setErrorText] = useState<string | null>(null);

  const presets = [100, 500, 1000, 5000];

  const handlePresetSelect = (value: number) => {
    setAmount(value);
    setCustomValue(value.toString());
    setErrorText(null);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const valStr = e.target.value.replace(/[^0-9]/g, ''); // only numbers
    setCustomValue(valStr);

    if (valStr === '') {
      setErrorText('Please enter a valid starting seed amount.');
      return;
    }

    const numericVal = parseInt(valStr, 10);
    if (numericVal < 10) {
      setErrorText('Seed amount must be at least ₹10 to simulate properly.');
    } else if (numericVal > 100000) {
      setErrorText('Keep it small! Limit is ₹1,00,000 for learning purposes.');
    } else {
      setErrorText(null);
      setAmount(numericVal);
    }
  };

  const handleNext = () => {
    if (errorText || customValue === '') return;
    onContinue(amount);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col w-full max-w-md mx-auto"
    >
      {/* Back navigation & Header */}
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={onBack}
          className="p-2 -ml-2 rounded-lg hover:bg-emerald-50 text-emerald-700 hover:text-emerald-950 transition-colors cursor-pointer"
          title="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Step 2 of 4</span>
      </div>

      {/* Main Beautiful Card */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-100 flex flex-col gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-2 block">Step 02: Pick Amount</span>
          <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight leading-tight">
            Choose starting seed
          </h2>
          <p className="mt-2 text-sm text-slate-500 leading-relaxed">
            Choose a mock starting capital. We will simulate how this precise amount behaves across options.
          </p>
        </div>

        {/* Dynamic Display Indicator */}
        <div className="flex flex-col items-center justify-center py-6 bg-emerald-50/50 rounded-2xl border border-emerald-100/50">
          <Coins className="w-8 h-8 text-emerald-600 mb-2" />
          <div className="flex items-baseline text-slate-900 font-extrabold text-4xl">
            <span className="text-2xl mr-1 text-slate-400">₹</span>
            <span className="tracking-tight">{amount.toLocaleString('en-IN')}</span>
          </div>
          <span className="text-xs text-slate-500 font-semibold mt-1">Mock Trial Balance</span>
        </div>

        {/* Grid Presets */}
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Preset Selections
          </label>
          <div className="grid grid-cols-2 gap-3">
            {presets.map((preset) => {
              const isActive = amount === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handlePresetSelect(preset)}
                  className={`p-4 border-2 rounded-2xl text-center transition-all cursor-pointer ${
                    isActive
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-black shadow-sm'
                      : 'border-slate-100 hover:border-slate-200 bg-white text-slate-700 font-bold'
                  }`}
                >
                  {isActive && <div className="text-[10px] text-emerald-600 uppercase tracking-wider font-extrabold mb-0.5">Selected</div>}
                  <div className="text-xl">₹{preset}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Input */}
        <div>
          <label htmlFor="custom-amount-input" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Enter Any Other Custom Amount (₹)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400">₹</span>
            <input
              id="custom-amount-input"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={customValue}
              onChange={handleInputChange}
              className={`w-full pl-9 pr-4 py-3 bg-white border-2 rounded-2xl font-bold text-slate-850 focus:outline-none focus:ring-2 ${
                errorText 
                  ? 'border-red-300 focus:ring-red-100 focus:border-red-400' 
                  : 'border-slate-100 focus:ring-emerald-100 focus:border-emerald-500'
              }`}
              placeholder="100"
            />
          </div>
          {errorText && (
            <p className="mt-2 text-xs font-bold text-red-500 flex items-center gap-1.5">
              <span>⚠️</span> {errorText}
            </p>
          )}
        </div>

        <button
          id="btn-amount-continue"
          onClick={handleNext}
          disabled={!!errorText || customValue === ''}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:hover:bg-emerald-600 text-white rounded-2xl font-bold text-lg transition-colors flex items-center justify-center gap-2 group cursor-pointer shadow-sm"
        >
          <span>Compare Investment Options</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
