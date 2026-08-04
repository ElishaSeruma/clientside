import { getStarted } from './src/functions/getStarted.js';
import {submitName} from './src/functions/submitName.js';
import { RadioSelection } from './src/functions/budget.js';
const page = document.body.dataset.page;

// index.html
if (page === "index") {
    document.getElementById("startButton").addEventListener("click", function() {
        getStarted();
    });
}


// names.html
if (page === "names") {
    const formId = document.getElementById("nameForm");
    formId.addEventListener("submit", function(event) {
        event.preventDefault(); 
        submitName();
    });
}

// budget.html
if (page === "budget") {
    const budgetForm = document.getElementById("budgetForm");

    budgetForm.addEventListener("change", function() {
        RadioSelection();
    });
}
