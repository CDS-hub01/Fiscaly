const currentDateElement = document.getElementById("current-date");
const totalBalanceElement = document.getElementById("total-balance");
const monthlyIncomeElement = document.getElementById("monthly-income");
const monthlyExpensesElement = document.getElementById("monthly-expenses");
const spendingTotalElement = document.getElementById("spending-total");
const spendingListElement = document.getElementById("spending-list");
const transactionListElement = document.getElementById("transaction-list");

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

const formatCurrency = (amount) => currencyFormatter.format(amount);

const renderSpending = (spendingData) => {
  spendingListElement.replaceChildren();

  spendingData.forEach((item) => {
    const row = document.createElement("div");
    row.classList.add("spending-item");

    const category = document.createElement("span");
    const dot = document.createElement("i");
    dot.classList.add("spending-dot", item.className);

    const categoryName = document.createElement("span");
    categoryName.textContent = item.category;
    category.append(dot, categoryName);

    const amount = document.createElement("strong");
    amount.textContent = formatCurrency(item.amount);

    row.append(category, amount);
    spendingListElement.appendChild(row);
  });
};

const renderTransactions = (transactions) => {
  transactionListElement.replaceChildren();

  transactions.forEach((transaction) => {
    const row = document.createElement("div");
    row.classList.add("transaction-row");

    const details = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = transaction.name;

    const information = document.createElement("span");
    information.textContent = `${transaction.category} · ${transaction.date}`;
    details.append(name, information);

    const amount = document.createElement("strong");
    const sign = transaction.type === "income" ? "+" : "-";
    amount.textContent = `${sign}${formatCurrency(transaction.amount)}`;
    amount.classList.add(transaction.type === "income" ? "positive" : "negative");

    row.append(details, amount);
    transactionListElement.appendChild(row);
  });
};

export const renderDashboard = (data) => {
  currentDateElement.textContent = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });

  totalBalanceElement.textContent = formatCurrency(data.balance);
  monthlyIncomeElement.textContent = formatCurrency(data.monthlyIncome);
  monthlyExpensesElement.textContent = formatCurrency(data.monthlyExpenses);
  spendingTotalElement.textContent = formatCurrency(data.monthlyExpenses);

  renderSpending(data.spending);
  renderTransactions(data.transactions);
};
