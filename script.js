import { getStarted } from './src/functions/getStarted.js';
import {submitName} from './src/functions/submitName.js';
import { RadioSelection, displayTransaction, deleteIncome, deleteExpense } from './src/functions/budget.js';
import { displayProfile } from './src/functions/profiles.js';
import { editProfile } from './src/functions/profiles.js';
import { displayAnalytics } from './src/functions/analytics.js';

const page = document.body.dataset.page;
window.deleteIncome = deleteIncome;
window.deleteExpense = deleteExpense;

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


    displayTransaction();
}

//profile.html
if (page === "profile") {
    displayProfile();

    const editButton = document.getElementById('editProfileButton');
    editButton.addEventListener('click', function(){
        editProfile();

    });
}


//analytics
if (page === "analytics") {
    displayAnalytics();
}