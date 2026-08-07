import { submitName } from "./submitName.js";

export function displayProfile() {
    const firstname = localStorage.getItem("firstname");
    const lastname = localStorage.getItem("lastname");

    const profileDetails = document.getElementById("profileDetails");

    profileDetails.innerHTML = ""
    

    if(firstname.trim() && lastname.trim() === "") {
        profileDetails.innerHTML = "<p>You haven't set your name yet. Click the button below to go to the names page and set your details</p><br><button id='goToNames'>Go to Names Page</button>";
    } else {
        profileDetails.innerHTML = `
            <p>First Name: ${firstname}</p>
            <p>Last Name: ${lastname}</p>
        `;
    }

}

export function editProfile() {
    window.alert(`Are you sure you want to change your details:\n\nDetails: ${localStorage.getItem("firstname")} ${localStorage.getItem("lastname")}`);


    const firstname = window.prompt("Enter your new first name:", localStorage.getItem("firstname"));
    const lastname = window.prompt("Enter your new last name:", localStorage.getItem("lastname"));

    localStorage.setItem("firstname",firstname);
    localStorage.setItem("lastname",lastname);

     if (firstname.trim() === "" || lastname.trim() === ""){
        alert("Please fill in both first name and last name.");
        firstname = window.prompt("Enter your new first name:", localStorage.getItem("firstname"));
        lastname = window.prompt("Enter your new last name:", localStorage.getItem("lastname"));
        return; // Stop the function if validation fails
    }

    window.location.href="profile.html";

}