export function displayAnalytics() {
    const incomeChartDiv = document.getElementById("incomeChartDiv");
    const expenseChartDiv = document.getElementById("expenseChartDiv");

    incomeChartDiv.innerHTML = `
        <h3>Income Chart</h3>
        <canvas id="incomeChart"></canvas>
    `;

    expenseChartDiv.innerHTML = `
        <h3>Expense Chart</h3>
        <canvas id="expenseChart"></canvas>
    `;

    // --- Step 1: Load income data from localStorage ---
    const incomeArray = JSON.parse(localStorage.getItem("incomeDataArray")) || [];

    // --- Step 2: Load and validate data from localStorage ---
    let incomeChartData;
    try {
        incomeChartData = {
            labels: incomeArray.map(function(item) {
                return item.incomeSource;
            }),
            values: incomeArray.map(function(item) {
                return item.income;
            })
        };

        if (!incomeChartData || !Array.isArray(incomeChartData.labels) || !Array.isArray(incomeChartData.values)) {
            throw new Error("Invalid chart data format");
        }
    } catch (err) {
        console.error("Error loading chart data:", err);
        incomeChartData = { labels: [], values: [] };
    }

    const incomeBarColors = ["red", "green", "blue", "orange", "brown", "pink"];

    // --- Step 3: Create Chart.js chart ---
    const incomeCtx = document.getElementById("incomeChart").getContext("2d");
    new Chart(incomeCtx, {
        type: "pie",
        data: {
            labels: incomeChartData.labels,
            datasets: [{
                label: "Income Data",
                data: incomeChartData.values,
                backgroundColor: incomeBarColors,
                borderColor: "rgba(54, 162, 235, 1)",
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    // --- Step 1: Load expense data from localStorage ---
    const expenseArray = JSON.parse(localStorage.getItem("expenseDataArray")) || [];

    // --- Step 2: Load and validate data from localStorage ---
    let expenseChartData;
    try {
        expenseChartData = {
            labels: expenseArray.map(function(item) {
                return item.expenseType;
            }),
            values: expenseArray.map(function(item) {
                return item.expense;
            })
        };

        if (!expenseChartData || !Array.isArray(expenseChartData.labels) || !Array.isArray(expenseChartData.values)) {
            throw new Error("Invalid chart data format");
        }
    } catch (err) {
        console.error("Error loading chart data:", err);
        expenseChartData = { labels: [], values: [] };
    }

    const expenseBarColors = ["red", "green", "blue", "orange", "brown", "pink"];

    // --- Step 3: Create Chart.js chart ---
    const expenseCtx = document.getElementById("expenseChart").getContext("2d");
    new Chart(expenseCtx, {
        type: "pie",
        data: {
            labels: expenseChartData.labels,
            datasets: [{
                label: "Expense Data",
                data: expenseChartData.values,
                backgroundColor: expenseBarColors,
                borderColor: "rgba(54, 162, 235, 1)",
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}