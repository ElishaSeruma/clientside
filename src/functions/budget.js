const budgetForm = document.getElementById("budgetForm");
const incomeForm = document.getElementById("incomeForm");
const expensesForm = document.getElementById("expensesForm");

export function RadioSelection() {
    const radioSelection = document.querySelector('input[name="selection"]:checked');
    if (!radioSelection) {
        alert("Please select an option.");
        return;
    }

    incomeForm.innerHTML = "";
    expensesForm.innerHTML = "";

    if(radioSelection.value=="income"){
        incomeForm.innerHTML = `
            <label for="income">Enter your income:</label>
            <input type="number" id="income" name="income" required>
            <label for="incomeSource">Enter the source of your income:</label>
            <input type="text" id="incomeSource" name="incomeSource" required>
            <label for="incomeDate">Enter the date you received this income:</label>
            <input type="date" id="incomeDate" name="incomeDate" required>
            <label for="paidInFull">Was this income paid in full?</label>
            <input type="checkbox" id="paidInFull" name="paidInFull">
            <button type="submit">Submit Income</button>

            
        `;
        incomeForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const income = document.getElementById("income").value;
            const incomeSource = document.getElementById("incomeSource").value;
            const incomeDate = document.getElementById("incomeDate").value;
            const paidInFull = document.getElementById("paidInFull").checked;

            if (income.trim() === "" || Number(income) <= 0) {
                alert("Please enter a valid income amount.");
                return;
            }

            if (incomeSource.trim() === "") {
                alert("Please enter an income source.");
                return;
            }

            if (incomeDate === "") {
                alert("Please enter an income date.");
                return;
            }

         
            let incomeDataArray = JSON.parse(localStorage.getItem("incomeDataArray")) || [];
            const incomeCounter = incomeDataArray.length + 1;

            const incomeData = {
                counter: incomeCounter ,
                income: Number(income),
                incomeSource: incomeSource,
                incomeDate: new Date(incomeDate),
                paidInFull: paidInFull
            };

            incomeDataArray.push(incomeData);
            localStorage.setItem("incomeDataArray", JSON.stringify(incomeDataArray));


            console.log("Income data submitted:", incomeData);
            window.alert("Income data submitted successfully!");
            window.location.href = "budget.html";
        });
    }else{
        expensesForm.innerHTML = `
            <label for="expense">Enter your expense:</label>
            <input type="number" id="expense" name="expense" required>
            <label for="expenseType">Enter the type of your expense:</label>
            <input type="text" id="expenseType" name="expenseType" required>
            <label for="expenseDate">Enter the date you made this expense:</label>
            <input type="date" id="expenseDate" name="expenseDate" required>
            <label for="essentialExpense">Is this expense essential?</label>
            <input type="checkbox" id="essentialExpense" name="essentialExpense">
            <button type="submit">Submit Expense</button>
        `;

        expensesForm.addEventListener('submit',function(event){
            event.preventDefault();
            
            const expense = document.getElementById("expense").value;
            const expenseType = document.getElementById("expenseType").value;
            const expenseDate = document.getElementById("expenseDate").value;
            const essentialExpense = document.getElementById("essentialExpense").checked;

            if(expense.trim() === "" || Number(expense) <= 0){
                alert("Please enter a valid expense amount.");
                return;
            }

            if(expenseType.trim() === ""){
                alert("Please enter an expense type.");
                return;
            }

            if(expenseDate === ""){
                alert("Please enter an expense date.");
                return;
            }
           
           


            let expenseDataArray=JSON.parse(localStorage.getItem("expenseDataArray")) || [];

            const expenseCounter = expenseDataArray.length +1;
            
             const expenseData = {
                counter: expenseCounter,
                expense: Number(expense),
                expenseType: expenseType,
                expenseDate: new Date(expenseDate),
                essentialExpense: essentialExpense
            };

            expenseDataArray.push(expenseData);
            localStorage.setItem("expenseDataArray", JSON.stringify(expenseDataArray));

            console.log("Expense data submitted:", expenseData);

            window.alert("Expense data submitted successfully!");
            window.location.href = "budget.html";
        });
    }};


export function displayTransaction() {
    const incomeDataArray = JSON.parse(localStorage.getItem("incomeDataArray")) || [];
    const expenseDataArray = JSON.parse(localStorage.getItem("expenseDataArray")) || [];

    const presentIncome = document.getElementById("IncomeTableDiv");
    const presentExpense = document.getElementById("ExpenseTableDiv");

    if (incomeDataArray.length === 0) {
        presentIncome.innerHTML = "<p>Income will appear here.</p>";
    } else {
        presentIncome.innerHTML = `
            <table>
                <tr>
                    <th>Counter</th>
                    <th>Income</th>
                    <th>Income Source</th>
                    <th>Date Received</th>
                    <th>Paid In Full</th>
                    <th>Action</th>
                </tr>

                ${incomeDataArray.map(function(item) {
                    return `
                        <tr>
                            <td>${item.counter}</td>
                            <td>${item.income}</td>
                            <td>${item.incomeSource}</td>
                            <td>${new Date(item.incomeDate).toLocaleDateString()}</td>
                            <td>${item.paidInFull ? "Yes" : "No"}</td>
                            <td><button onclick="deleteIncome(${item.counter})">Delete</button></td>
                        </tr>
                    `;
                }).join("")}
            </table>
        `;
    }

    if (expenseDataArray.length === 0) {
        presentExpense.innerHTML = "<p>Expenses will appear here.</p>";
    } else {
        presentExpense.innerHTML = `
            <table>
                <tr>
                    <th>Counter</th>
                    <th>Expense</th>
                    <th>Expense Type</th>
                    <th>Date Made</th>
                    <th>Essential</th>
                    <th>Action</th>
                </tr>

                ${expenseDataArray.map(function(item) {
                    return `
                        <tr>
                            <td>${item.counter}</td>
                            <td>${item.expense}</td>
                            <td>${item.expenseType}</td>
                            <td>${new Date(item.expenseDate).toLocaleDateString()}</td>
                            <td>${item.essentialExpense ? "Yes" : "No"}</td>
                            <td><button onclick="deleteExpense(${item.counter})">Delete</button></td>
                        </tr>
                    `;
                }).join("")}
            </table>
        `;
    }
}

export function deleteIncome(counter) {
    let incomeDataArray = JSON.parse(localStorage.getItem("incomeDataArray")) || [];

    incomeDataArray = incomeDataArray.filter(function(item) {
        return item.counter !== counter;
    });

    localStorage.setItem("incomeDataArray", JSON.stringify(incomeDataArray));

    displayTransaction();
}

export function deleteExpense(counter) {
    let expenseDataArray = JSON.parse(localStorage.getItem("expenseDataArray")) || [];

    expenseDataArray = expenseDataArray.filter(function(item) {
        return item.counter !== counter;
    });

    localStorage.setItem("expenseDataArray", JSON.stringify(expenseDataArray));

    displayTransaction();
}
    