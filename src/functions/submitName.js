export function submitName() {
    
    const firstname = document.getElementById("firstname").value;
    const lastname = document.getElementById("lastname").value;

    if (firstname.trim() === "" || lastname.trim() === ""){
        alert("Please fill in both first name and last name.");
        return; // Stop the function if validation fails
    }

    if (isNaN(firstname) && isNaN(lastname)) {
        localStorage.setItem("firstname", firstname);
        console.log(firstname);
        localStorage.setItem("lastname", lastname);
        console.log(lastname);
        window.alert("Welcome " + firstname + " " + lastname + "! You will be redirected to the budget page.");
        //simple validation to check if the input is not a number and if it is not a number then it will store the name in local storage and redirect to budget.html
        window.setTimeout(openBudget,300);
        //timer to open the budget.html page after 3 seconds
        window.open("budget.html");
    } else {
        alert("Please enter valid names (do not enter numbers).");
    }

    console.log(localStorage);
};

function openBudget() {
    window.location.href = "budget.html";
}

