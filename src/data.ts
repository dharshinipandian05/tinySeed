import { InvestmentOption, LearningArticle } from './types';

export const INVESTMENT_OPTIONS: InvestmentOption[] = [
  {
    id: 'savings',
    name: 'Savings Account',
    tagline: 'The ultimate digital safehouse for your spare money.',
    riskLevel: 'Very Low',
    riskColor: 'bg-green-100 text-green-700 border-green-200',
    avatarEmoji: '🏦',
    annualReturnText: '3.5% per year',
    explanation: 'A regular bank account where your money stays completely safe. The bank pays you a small token of interest to say "thank you" for keeping your money with them.',
    pros: [
      'Withdraw your money instantly, 24/7',
      'Government insured up to ₹5 Lakhs per bank',
      'Zero chance of your balance going down'
    ],
    cons: [
      'Very slow wealth growth',
      'Cannot keep up with rising costs (inflation)'
    ],
    scenarios: {
      good: {
        label: 'Good Year',
        returnRate: 0.035,
        description: 'The economy is strong and the bank pays the promised interest. Your money grows predictably.'
      },
      average: {
        label: 'Average Year',
        returnRate: 0.035,
        description: 'Standard year. Your money stays perfectly safe and earns the standard interest rate.'
      },
      bad: {
        label: 'Bad Year',
        returnRate: 0.035,
        description: 'Even in a massive stock market crash, your money is untouched and earns the same safe interest.'
      }
    }
  },
  {
    id: 'fd',
    name: 'Fixed Deposit (FD)',
    tagline: 'Lock in a fixed growth rate for a secure promise.',
    riskLevel: 'Low',
    riskColor: 'bg-blue-100 text-blue-700 border-blue-200',
    avatarEmoji: '🔒',
    annualReturnText: '7.0% per year',
    explanation: 'You promise to lock your money with the bank for a set period. In return for your commitment, the bank guarantees a much higher, pre-fixed interest rate than a savings account.',
    pros: [
      '100% guaranteed growth rate from day one',
      'Much higher interest than a regular savings account',
      'Extremely safe and inflation-resistant'
    ],
    cons: [
      'Losing a bit of interest if you withdraw early',
      'No extra returns if the economy performs exceptionally well'
    ],
    scenarios: {
      good: {
        label: 'Good Year',
        returnRate: 0.07,
        description: 'You get exactly the promised interest. Clean, steady, and exactly on time.'
      },
      average: {
        label: 'Average Year',
        returnRate: 0.07,
        description: 'You get exactly the promised returns. Safe from any daily stock market movements.'
      },
      bad: {
        label: 'Bad Year',
        returnRate: 0.07,
        description: 'The stock market dips, but your FD remains robust! You earn the exact same 7% guaranteed reward.'
      }
    }
  },
  {
    id: 'index_fund',
    name: 'Index Fund',
    tagline: 'An automatic basket of India’s top 50 largest companies.',
    riskLevel: 'Medium to High',
    riskColor: 'bg-amber-100 text-amber-700 border-amber-200',
    avatarEmoji: '🌱',
    annualReturnText: '12.0% average per year',
    explanation: 'Instead of choosing one stock, you buy a tiny slice of India’s 50 biggest market leaders (like Reliance, HDFC, Infosys, etc.). When India’s economy grows, your small fund grows alongside it.',
    pros: [
      'Highest long-term growth potential among the three options',
      'Own a small part of the country’s biggest successful businesses',
      'No need to study individual stocks or trade daily'
    ],
    cons: [
      'No guaranteed returns; value fluctuates up & down daily',
      'Can temporarily show lower or negative value in a bad market year'
    ],
    scenarios: {
      good: {
        label: 'Good Year',
        returnRate: 0.22,
        description: 'The Indian economy booms! Companies sell more products, stock prices soar, and your seed grows exceptionally fast (+22%).'
      },
      average: {
        label: 'Average Year',
        returnRate: 0.12,
        description: 'Healthy economic growth. Companies earn good profits and your fund rises by its historical average (+12%).'
      },
      bad: {
        label: 'Bad Year',
        returnRate: -0.15,
        description: 'Economic recession or shock. Company valuations drop temporarily. Your fund shrinks in value (-15%). If you hold through other years, it usually recovers!'
      }
    }
  }
];

export const LEARNING_ARTICLES: LearningArticle[] = [
  {
    id: 'what-is-investing',
    title: 'What is Investing?',
    emoji: '🌱',
    summary: 'Understand the difference between spending, saving, and letting your money work for you.',
    content: [
      'Imagine you have a single seed of a mango tree. If you keep it locked in a tight desk drawer, it stays exactly as one seed forever. If you throw it away or spend it on instant items, it is gone instantly.',
      'Investing is like planting that seed in rich soil, watering it, and giving it time. Gradually, that single seed grows into a sturdy tree that yields thousands of sweet mangoes.',
      'In the financial world, investing means putting your spare money into assets (like general businesses, banks, or loans) that have the potential to grow in value over time. Instead of working hard to earn every single rupee yourself, you let your accumulated money do some heavy lifting for you.'
    ],
    takeaway: 'Investing is about planting your spare money today so it grows into a fruitful tree for your future.'
  },
  {
    id: 'what-is-growth',
    title: 'What is Growth?',
    emoji: '📈',
    summary: 'How small amounts turn into bigger amounts using interest and compounding.',
    content: [
      'Growth, or "returns," is the wage or reward you earn because your investment was productive and useful to someone else.',
      'When you invest in a bank deposit (like an FD), the bank pays you interest because they utilize your money to offer loans that help people buy cars, build homes, or fund schools. When you invest in an index fund, your money grows because the companies you own small pieces of are selling actual goods and growing their annual profits.',
      'Over time, growth leads to a magical concept called compounding—where your earned returns start earning returns of their own, snowballing your tiny seed into a large forest over the years!'
    ],
    takeaway: 'Growth is the organic reward you receive for allowing your capital to build value in the real world.'
  },
  {
    id: 'what-is-risk',
    title: 'What is Risk?',
    emoji: '🌧️',
    summary: 'Why some investments fluctuate in value and the natural price of seeking higher returns.',
    content: [
      'Risk is simply the chance that your investment might perform differently than you expected, including the possibility of temporarily losing some of its value.',
      'Think of it like weather: keeping your money in a savings account is like placing your seed inside a cozy, climate-controlled greenhouse. It is 100% safe from cold winds or direct storms, but there is limited space, and it can never grow into a giant wild tree.',
      'An Index Fund is like planting your seed out in the wilderness. It is prone to sudden stormy seasons (market down-cycles) where branches can break. But it also gets full sunlight and rich natural rain, allowing it to grow taller than any greenhouse plant ever could.',
      'The golden rule of investing: higher potential growth always requires taking on more risk. Fear of risk shouldn’t stop you—rather, understanding your risk allows you to choose the right environment for your seeds.'
    ],
    takeaway: 'Risk isn’t a danger to be avoided at all costs—it is the natural, necessary price of admission for higher growth.'
  },
  {
    id: 'why-not-just-save',
    title: 'Why Not Just Save?',
    emoji: '🏦',
    summary: 'The hidden hazard of keeping 100% of your wealth in cash or low-interest vaults.',
    content: [
      'Saving means storing money in a highly accessible, risk-free place. It is perfect and absolutely required for emergency funds!',
      'But keeping too much money safe inside paper cash or basic physical boxes has a silent, invisible villain: Inflation.',
      'Inflation is the rate at which buying things becomes more expensive. If a delicious plate of warm idli costs ₹100 today, it might cost ₹106 next year. If your ₹100 was sitting idle inside a cookie jar, your cash did not grow. Now, it can only purchase 94% of that same plate of idlis! Your physical money is still ₹100, but its power is weaker.',
      'To beat rising expenses, your long-term wealth needs to be invested where it can grow faster than inflation. That is why simple saving is not enough for lifetime financial security.'
    ],
    takeaway: 'Saving protects your physical currency from theft, but investing protects your actual purchasing power from rising prices.'
  }
];
