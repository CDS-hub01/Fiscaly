const chartContainer = document.getElementById("cashflow-chart");
const monthsContainer = document.getElementById("chart-months");

export const renderCashflowChart = (cashflowData) => {
  chartContainer.replaceChildren();
  monthsContainer.replaceChildren();

  const maximumIncome = Math.max(...cashflowData.map((item) => item.income), 1);

  cashflowData.forEach((item) => {
    const bar = document.createElement("div");
    bar.classList.add("chart-bar");
    bar.style.height = `${(item.income / maximumIncome) * 100}%`;
    bar.title = `${item.month}: $${item.income.toLocaleString("en-US")}`;
    chartContainer.appendChild(bar);

    const monthLabel = document.createElement("span");
    monthLabel.textContent = item.month;
    monthsContainer.appendChild(monthLabel);
  });
};
