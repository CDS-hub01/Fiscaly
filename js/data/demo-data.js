export const financialData = {
  currency: "USD",
  balance: 24680.50,
  monthlyIncome: 6400.00,
  monthlyExpenses: 2150.75,
  spending: [
    { category: "Housing", amount: 950.00, className: "housing" },
    { category: "Food", amount: 520.75, className: "food" },
    { category: "Transport", amount: 280.00, className: "transport" },
    { category: "Other", amount: 400.00, className: "other" }
  ],
  cashflow: [
    { month: "Jul", income: 4200, expenses: 2800 },
    { month: "Aug", income: 5100, expenses: 3200 },
    { month: "Sep", income: 4600, expenses: 2900 },
    { month: "Oct", income: 5800, expenses: 3500 },
    { month: "Nov", income: 4900, expenses: 3100 },
    { month: "Dec", income: 6400, expenses: 2150.75 }
  ],
  transactions: [
    { id: 1, name: "Monthly salary", category: "Income", date: "December 1", amount: 4800.00, type: "income" },
    { id: 2, name: "Apartment rent", category: "Housing", date: "December 3", amount: 950.00, type: "expense" },
    { id: 3, name: "Grocery shopping", category: "Food", date: "December 4", amount: 125.75, type: "expense" },
    { id: 4, name: "Freelance payment", category: "Income", date: "December 5", amount: 1600.00, type: "income" }
  ]
};
