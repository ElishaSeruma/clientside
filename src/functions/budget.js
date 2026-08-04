const budgetForm = document.getElementById("budgetForm");
const incomeForm = document.getElementById("showLogIncome");
const expensesForm = document.getElementById("showLogExpenses");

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
        const incomeValue = document.getElementById("income");
        incomeValue.addEventListener("input", function() {
            if (incomeValue.value < 0 || incomeValue.value === isNaN(incomeValue.value) || incomeValue.value === "") {
                alert("Income input is incorrect.");
                incomeValue.value = "";
            }else {
                localStorage.setItem('income',incomeValue.value)
            }
        });

        
    }
    
};