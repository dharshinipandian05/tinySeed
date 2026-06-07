import { useState } from 'react';
import { BookOpen, Mail, Sprout } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ScreenId, InvestmentOptionId } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import AmountSelectionScreen from './components/AmountSelectionScreen';
import CompareScreen from './components/CompareScreen';
import SimulatorScreen from './components/SimulatorScreen';
import SuccessScreen from './components/SuccessScreen';
import LearningCenter from './components/LearningCenter';

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('welcome');
  const [prevScreen, setPrevScreen] = useState<ScreenId>('welcome');
  const [amount, setAmount] = useState<number>(100);
  const [selectedOption, setSelectedOption] = useState<InvestmentOptionId | null>(null);
  const [outcomeRangeText, setOutcomeRangeText] = useState<string>('');

  // Handle navigating to Learning Center and saving current screen state
  const openLearningCenter = () => {
    setPrevScreen(screen);
    setScreen('learning_center');
  };

  const closeLearningCenter = () => {
    setScreen(prevScreen);
  };

  const resetAll = () => {
    setScreen('welcome');
    setAmount(100);
    setSelectedOption(null);
    setOutcomeRangeText('');
  };

  return (
    <div className="min-h-screen bg-emerald-50 text-slate-800 flex flex-col items-center justify-between font-sans antialiased relative overflow-hidden selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Background Organic Ambient Accents */}
      <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full bg-emerald-100/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-50/60 blur-[120px] pointer-events-none" />

      {/* Main Unified Header */}
      <header className="w-full bg-white border-b border-emerald-100 sticky top-0 z-30 shrink-0 shadow-sm">
        <div className="max-w-xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={resetAll}
            className="flex items-center gap-2 text-emerald-700 hover:text-emerald-950 transition-colors focus:outline-none cursor-pointer"
            title="Reset to TinySeed home"
          >
            <Sprout className="w-5 h-5 text-emerald-600 fill-current" />
            <span className="font-extrabold text-xl tracking-tight text-slate-900">TinySeed</span>
          </button>

          {/* Floater links to quickly trigger Learning Center */}
          <div className="flex items-center gap-3">
            {screen !== 'learning_center' && (
              <button
                onClick={openLearningCenter}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-950 transition-colors flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100/50 px-3 py-1.5 rounded-xl border border-emerald-100 cursor-pointer"
                title="Open Learning Center"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Learning Center</span>
              </button>
            )}

            <a
              href="mailto:dharshinipandian05@gmail.com"
              className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
              title="Get Support"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Focus Container */}
      <main className="w-full max-w-xl px-4 py-8 md:py-12 flex-1 flex flex-col justify-start relative z-10">
        <div className="w-full">
          <AnimatePresence mode="wait">
            {screen === 'welcome' && (
              <WelcomeScreen
                onStart={() => setScreen('amount_selection')}
                onOpenLearning={openLearningCenter}
              />
            )}

            {screen === 'amount_selection' && (
              <AmountSelectionScreen
                initialAmount={amount}
                onBack={() => setScreen('welcome')}
                onContinue={(chosenAmount) => {
                  setAmount(chosenAmount);
                  setScreen('compare');
                }}
              />
            )}

            {screen === 'compare' && (
              <CompareScreen
                amount={amount}
                selectedOption={selectedOption}
                onSelectOption={setSelectedOption}
                onBack={() => setScreen('amount_selection')}
                onContinue={() => setScreen('simulator')}
              />
            )}

            {screen === 'simulator' && selectedOption && (
              <SimulatorScreen
                amount={amount}
                selectedOptionId={selectedOption}
                onBack={() => setScreen('compare')}
                onInvest={(outcomeRangeText) => {
                  setOutcomeRangeText(outcomeRangeText);
                  setScreen('success');
                }}
              />
            )}

            {screen === 'success' && selectedOption && (
              <SuccessScreen
                amount={amount}
                selectedOptionId={selectedOption}
                outcomeRangeText={outcomeRangeText}
                onReset={resetAll}
                onOpenLearning={openLearningCenter}
              />
            )}

            {screen === 'learning_center' && (
              <LearningCenter onClose={closeLearningCenter} />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Tiny Footer */}
      <footer className="w-full py-6 border-t border-emerald-100 text-center relative z-10 bg-white">
        <div className="max-w-xl mx-auto px-6">
          <p className="text-[10px] text-slate-405 leading-relaxed">
            TinySeed is a mock playground simulation. No real trades or portfolios are executed.<br />
            © {new Date().getFullYear()} TinySeed • Learning simplified.
          </p>
        </div>
      </footer>
    </div>
  );
}
