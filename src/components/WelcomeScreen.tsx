import { ArrowRight, BookOpen, ShieldAlert, Sprout } from 'lucide-react';
import { motion } from 'motion/react';

interface WelcomeScreenProps {
  onStart: () => void;
  onOpenLearning: () => void;
}

export default function WelcomeScreen({ onStart, onOpenLearning }: WelcomeScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-6 w-full max-w-md mx-auto"
    >
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-100 flex flex-col items-center text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-4 block">Step 01: Welcome</span>
        
        <motion.div
          initial={{ scale: 0.9, rotate: -5 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 15, delay: 0.1 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl mb-5 border border-emerald-100"
        >
          <Sprout className="w-8 h-8" />
        </motion.div>

        <h1 className="text-3xl font-extrabold text-slate-900 leading-tight mb-4">
          Start investing with just <span className="text-emerald-600 font-black">₹100</span>
        </h1>
        
        <p className="text-slate-500 mb-6 leading-relaxed text-sm">
          TinySeed is your safe place to learn. No real money is involved, and no risk is taken. Just a beautiful playground to see how seeds grow.
        </p>

        <button
          id="btn-start-planting"
          onClick={onStart}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer group"
        >
          <span>Plant My First ₹100</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>

        <button
          id="btn-learn-basics"
          onClick={onOpenLearning}
          className="w-full mt-4 text-emerald-600 hover:text-emerald-700 font-semibold text-sm cursor-pointer flex items-center justify-center gap-2"
        >
          <BookOpen className="w-4 h-4" />
          <span>Learn the Basics First</span>
        </button>
      </div>

      {/* Safety Shield Message */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm flex items-start gap-3 mt-1 text-left"
      >
        <ShieldAlert className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-bold text-slate-800">100% Risk-Free Playground</h4>
          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
            No KYC, bank log-ins, or actual transactions are handled here. It is fully offline in your simulated browser sandbox to let you test freely.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
