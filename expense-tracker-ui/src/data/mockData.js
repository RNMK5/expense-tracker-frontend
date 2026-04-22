export const monthlyOverview = [
  { month: 'Jan', income: 58000, expense: 32400, savings: 25600 },
  { month: 'Feb', income: 60000, expense: 35500, savings: 24500 },
  { month: 'Mar', income: 62000, expense: 37800, savings: 24200 },
  { month: 'Apr', income: 64000, expense: 36200, savings: 27800 },
  { month: 'May', income: 63000, expense: 39100, savings: 23900 },
  { month: 'Jun', income: 67000, expense: 40500, savings: 26500 },
];

export const categoryBreakdown = [
  { name: 'Food', value: 9500 },
  { name: 'Rent', value: 18000 },
  { name: 'Transport', value: 4200 },
  { name: 'Shopping', value: 6100 },
  { name: 'Bills', value: 5300 },
  { name: 'Health', value: 2200 },
];

export const recentTransactions = [
  {
    id: 1,
    title: 'Grocery Shopping',
    category: 'Food',
    type: 'expense',
    amount: 1850,
    date: '2026-04-12',
    note: 'Weekly groceries',
  },
  {
    id: 2,
    title: 'Salary Credit',
    category: 'Income',
    type: 'income',
    amount: 62000,
    date: '2026-04-01',
    note: 'Monthly salary',
  },
  {
    id: 3,
    title: 'Electricity Bill',
    category: 'Bills',
    type: 'expense',
    amount: 2400,
    date: '2026-04-09',
    note: 'April utility bill',
  },
  {
    id: 4,
    title: 'Cab to Office',
    category: 'Transport',
    type: 'expense',
    amount: 420,
    date: '2026-04-11',
    note: 'Late evening ride',
  },
  {
    id: 5,
    title: 'Freelance Payment',
    category: 'Income',
    type: 'income',
    amount: 12000,
    date: '2026-04-07',
    note: 'Landing page work',
  },
  {
    id: 6,
    title: 'Medicine Purchase',
    category: 'Health',
    type: 'expense',
    amount: 870,
    date: '2026-04-06',
    note: 'Cold medication',
  },
];

export const budgetGoals = [
  { name: 'Food', spent: 9500, limit: 12000 },
  { name: 'Transport', spent: 4200, limit: 6000 },
  { name: 'Shopping', spent: 6100, limit: 7000 },
  { name: 'Bills', spent: 5300, limit: 6000 },
];

export const insightCards = [
  {
    title: 'Strongest Saving Month',
    value: 'April',
    description: 'Savings improved due to lower shopping and transport spend.',
  },
  {
    title: 'Largest Expense Area',
    value: 'Rent',
    description: 'Housing continues to take the biggest share of monthly spending.',
  },
  {
    title: 'Financial Health',
    value: 'Stable',
    description: 'Income is consistently higher than expense across recent months.',
  },
];
