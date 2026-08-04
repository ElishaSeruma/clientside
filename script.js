import { getStarted } from './src/functions/getStarted.js';
import {submitName} from './src/functions/submitName.js';
const page = document.body.dataset.page;

// index.html
if (page === "index") {
    document.getElementById("startButton").addEventListener("click", function() {
        getStarted();
    });
}


// budget.html
if (page === "budget") {
    const formId = document.getElementById("nameForm");
    formId.addEventListener("submit", function(event) {
        event.preventDefault(); 
        submitName();
    });
}

