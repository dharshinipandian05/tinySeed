export type ScreenId = 'welcome' | 'amount_selection' | 'compare' | 'simulator' | 'success' | 'learning_center';

export type InvestmentOptionId = 'savings' | 'fd' | 'index_fund';

export interface ScenarioOutcome {
  label: string; // "Good Year", "Average Year", "Bad Year"
  returnRate: number; // e.g. 0.15 for 15%
  description: string;
}

export interface InvestmentOption {
  id: InvestmentOptionId;
  name: string;
  tagline: string;
  riskLevel: 'Very Low' | 'Low' | 'Medium to High';
  riskColor: string; // css classes for color coding
  avatarEmoji: string; // for high-interest friendly visual
  annualReturnText: string; // e.g. "3.5% per year"
  explanation: string;
  pros: string[];
  cons: string[];
  scenarios: {
    good: ScenarioOutcome;
    average: ScenarioOutcome;
    bad: ScenarioOutcome;
  };
}

export interface LearningArticle {
  id: string;
  title: string;
  emoji: string;
  summary: string;
  content: string[]; // multi-paragraph text
  takeaway: string;
}
