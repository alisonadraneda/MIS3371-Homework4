/*
Program Name: script.js
Author: Alison Adraneda
Date Created: 06/18/2026
Date Last Edited: 06/26/2026
Version: 1.0
Description: JavaScript functions for Homework 3 patient registration form.
*/



function updateRating() {
    let rating = document.getElementById("healthRating").value;
    document.getElementById("ratingValue").innerHTML = rating;
}
function validateUserID() {
    console.log("validateUserID running");

    let userID = document.getElementById("userID").value;
    let error = document.getElementById("userIDError");

    if (userID.length == 0) {
        error.innerHTML = "User ID is required.";
        return false;
    }

    // Cannot start with a number
    if (/^[0-9]/.test(userID)) {
        error.innerHTML = "User ID cannot start with a number.";
        return false;
    }

    // First character must be a letter
    if (!/^[A-Za-z]/.test(userID)) {
        error.innerHTML = "User ID must start with a letter.";
        return false;
    }

    // Invalid characters
    if (!/^[A-Za-z0-9_-]+$/.test(userID)) {
        error.innerHTML =
            "Only letters, numbers, underscores (_) and dashes (-) are allowed.";
        return false;
    }

    // Length
    if (userID.length < 5) {
        error.innerHTML = "User ID must be at least 5 characters.";
        return false;
    }

    if (userID.length > 20) {
        error.innerHTML = "User ID cannot exceed 20 characters.";
        return false;
    }

    error.innerHTML = "";
    return true;
}

function validateFirstName() {

    let firstName = document.getElementById("firstName").value;
    let error = document.getElementById("firstNameError");

    if (firstName.length == 0) {
        error.innerHTML = "First name is required.";
        return false;
    }

    if (!/^[A-Za-z' -]{1,30}$/.test(firstName)) {
        error.innerHTML = "Letters, apostrophes, and dashes only.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function validateLastName() {

    let lastName = document.getElementById("lastName").value;
    let error = document.getElementById("lastNameError");

    if (lastName.length == 0) {
        error.innerHTML = "Last name is required.";
        return false;
    }

    if (!/^[A-Za-z' -]{1,30}$/.test(lastName)) {
        error.innerHTML = "Letters, apostrophes, and dashes only.";
        return false;
    }

    error.innerHTML = "";
    return true;
}


function validateMiddleInitial() {

    let mi = document.getElementById("middleInitial").value;
    let error = document.getElementById("middleInitialError");

    if (mi.length == 0) {
        error.innerHTML = "";
        return true;
    }

    if (!/^[A-Za-z]$/.test(mi)) {
        error.innerHTML = "Enter one letter only.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function validateDOB() {

    let dob = document.getElementById("dob").value;
    let error = document.getElementById("dobError");

    if (dob === "") {
        error.innerHTML = "Date of birth is required.";
        return false;
    }

    let parts = dob.split("-");

    let birthDate = new Date(
        parts[0],        // year
        parts[1] - 1,    // month (0-11)
        parts[2]         // day
    );

    birthDate.setHours(0, 0, 0, 0);

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let oldest = new Date();
    oldest.setFullYear(today.getFullYear() - 120);

    if (birthDate > today) {
        error.innerHTML = "Date cannot be in the future.";
        return false;
    }

    if (birthDate < oldest) {
        error.innerHTML = "Date cannot be more than 120 years ago.";
        return false;
    } error.innerHTML = "";
    return true;
}
function formatSSN() {

    let ssn = document.getElementById("ssn");
    let error = document.getElementById("ssnError");

    let numbers = ssn.value.replace(/\D/g, "");

    if (numbers.length > 3)
        numbers = numbers.slice(0, 3) + "-" + numbers.slice(3);

    if (numbers.length > 6)
        numbers = numbers.slice(0, 6) + "-" + numbers.slice(6);

    ssn.value = numbers;

    if (numbers.length == 0) {
        error.innerHTML = "Social Security Number is required.";
        return false;
    }

    if (!/^\d{3}-\d{2}-\d{4}$/.test(numbers)) {
        error.innerHTML = "SSN must be 9 digits.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function validateAddress1() {

    let address = document.getElementById("address1").value;
    let error = document.getElementById("address1Error");

    if (address.length == 0) {
        error.innerHTML = "Address Line 1 is required.";
        return false;
    }

    if (address.length < 2 || address.length > 30) {
        error.innerHTML = "Address must be 2-30 characters.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function validateAddress2() {

    let address = document.getElementById("address2").value;
    let error = document.getElementById("address2Error");

    if (address.length == 0) {
        error.innerHTML = "";
        return true;
    }

    if (address.length < 2 || address.length > 30) {
        error.innerHTML = "Address Line 2 must be 2-30 characters.";
        return false;
    }

    error.innerHTML = "";
    return true;
}


function validateCity() {

    let city = document.getElementById("city").value;
    let error = document.getElementById("cityError");

    if (city.length == 0) {
        error.innerHTML = "City is required.";
        return false;
    }

    if (!/^[A-Za-z ]{2,30}$/.test(city)) {
        error.innerHTML = "City must contain letters only.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function validateZip() {

    let zip = document.getElementById("zip").value;
    let error = document.getElementById("zipError");

    if (zip.length == 0) {
        error.innerHTML = "ZIP Code is required.";
        return false;
    }

    if (!/^\d{5}$/.test(zip)) {
        error.innerHTML = "ZIP Code must be exactly 5 digits.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function formatPhone() {

    let phone = document.getElementById("phone");
    let error = document.getElementById("phoneError");

    let numbers = phone.value.replace(/\D/g, "");

    if (numbers.length > 3)
        numbers = numbers.slice(0, 3) + "-" + numbers.slice(3);

    if (numbers.length > 7)
        numbers = numbers.slice(0, 7) + "-" + numbers.slice(7);

    phone.value = numbers;

    if (numbers.length == 0) {
        error.innerHTML = "Phone number is required.";
        return false;
    }

    if (!/^\d{3}-\d{3}-\d{4}$/.test(numbers)) {
        error.innerHTML = "Phone number must be 10 digits.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function validateEmail() {

    let email = document.getElementById("email").value.toLowerCase();
    document.getElementById("email").value = email;

    let error = document.getElementById("emailError");

    if (email.length == 0) {
        error.innerHTML = "Email is required.";
        return false;
    }

    if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email)) {
        error.innerHTML = "Enter a valid email address.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function validateState() {

    let state = document.getElementById("state").value;
    let error = document.getElementById("stateError");

    if (state == "") {
        error.innerHTML = "Please select a state.";
        return false;
    }

    error.innerHTML = "";
    return true;
}


function validatePassword() {

    let password = document.getElementById("password").value;
    let userID = document.getElementById("userID").value.toLowerCase();
    let error = document.getElementById("passwordError");

    if (password.length == 0) {
        error.innerHTML = "Password is required.";
        return false;
    }

    if (password.length < 8) {
        error.innerHTML = "Password must be at least 8 characters.";
        return false;
    }

    if (!/[A-Z]/.test(password)) {
        error.innerHTML = "Password needs an uppercase letter.";
        return false;
    }

    if (!/[a-z]/.test(password)) {
        error.innerHTML = "Password needs a lowercase letter.";
        return false;
    }

    if (!/[0-9]/.test(password)) {
        error.innerHTML = "Password needs a number.";
        return false;
    }

    if (password.toLowerCase() == userID) {
        error.innerHTML = "Password cannot contain your User ID.";
        return false;
    }

    let first = document.getElementById("firstName").value.toLowerCase();
    let last = document.getElementById("lastName").value.toLowerCase();

    if (
        (first !== "" && password.toLowerCase().includes(first)) ||
        (last !== "" && password.toLowerCase().includes(last))
    ) {
        error.innerHTML = "Password cannot contain your first or last name.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function validateConfirmPassword() {

    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;
    let error = document.getElementById("confirmPasswordError");

    if (confirm.length == 0) {
        error.innerHTML = "Please re-enter your password.";
        return false;
    }

    if (password != confirm) {
        error.innerHTML = "Passwords do not match.";
        return false;
    }

    error.innerHTML = "";
    return true;
}

function validateSymptoms() {

    let symptoms = document.getElementById("symptoms").value;
    let error = document.getElementById("symptomsError");

    if (symptoms.length == 0) {
        error.innerHTML = "";
        return true;
    }

    if (symptoms.length > 500) {
        error.innerHTML = "Please keep symptoms under 500 characters.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function validateGender() {

    let gender = document.querySelector('input[name="gender"]:checked');
    let error = document.getElementById("genderError");

    if (!gender) {
        error.innerHTML = "Please select a gender.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function validateInsurance() {

    let insurance =
        document.querySelector('input[name="insurance"]:checked');

    let error = document.getElementById("insuranceError");

    if (!insurance) {
        error.innerHTML = "Please select Yes or No.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function validateVaccinated() {

    let vaccinated =
        document.querySelector('input[name="vaccinated"]:checked');

    let error = document.getElementById("vaccinatedError");

    if (!vaccinated) {
        error.innerHTML = "Please select Yes or No.";
        return false;
    }

    error.innerHTML = "";
    return true;
}
function reviewForm() {

    let table = document.getElementById("reviewTable");

    let gender =
        document.querySelector('input[name="gender"]:checked')?.value || "";

    let insurance =
        document.querySelector('input[name="insurance"]:checked')?.value || "";

    let vaccinated =
        document.querySelector('input[name="vaccinated"]:checked')?.value || "";

    let history = [...document.querySelectorAll('input[type="checkbox"]:checked')]
        .filter(box => box.id !== "rememberMe")
        .map(box => box.value)
        .join(", ");

    table.innerHTML = `
    <tr>
        <th>Field</th>
        <th>Information</th>
    </tr>

 <tr>
    <td>First Name</td>
    <td>${document.getElementById("firstName").value}</td>
</tr>

<tr>
    <td>Middle Initial</td>
    <td>${document.getElementById("middleInitial").value}</td>
</tr>

<tr>
    <td>Last Name</td>
    <td>${document.getElementById("lastName").value}</td>
</tr>

    <tr>
        <td>Date of Birth</td>
        <td>${document.getElementById("dob").value}</td>
    </tr>

    <tr>
        <td>Email</td>
        <td>${document.getElementById("email").value}</td>
    </tr>

    <tr>
        <td>Phone</td>
        <td>${document.getElementById("phone").value}</td>
    </tr>

    <tr>
    <td>Address</td>

   <td>
    ${document.getElementById("address1").value}
    ${document.getElementById("address2").value ? "<br>" + document.getElementById("address2").value : ""}
    <br>
    ${document.getElementById("city").value}, ${document.getElementById("state").value} ${document.getElementById("zip").value}
</td>

</tr>

    <tr>
        <td>Symptoms</td>
        <td>${document.getElementById("symptoms").value}</td>
    </tr>

    <tr>
        <td>Health Rating</td>
        <td>${document.getElementById("healthRating").value}</td>
    </tr>

    <tr>
        <td>User ID</td>
<td>${document.getElementById("userID").value.toLowerCase()}</td>

</tr>

    <tr>
        <td>Gender</td>
        <td>${gender}</td>
    </tr>

    <tr>
        <td>Health Insurance</td>
        <td>${insurance}</td>
    </tr>

    <tr>
        <td>Vaccinations</td>
        <td>${vaccinated}</td>
    </tr>

    <tr>
        <td>Medical History</td>
        <td>${history}</td>
    </tr>
    `;
}
function clearForm() {

    document.getElementById("reviewTable").innerHTML =
        `
    <tr>
        <th>Field</th>
        <th>Information</th>
    </tr>
    `;

    document.getElementById("submitBtn").disabled = true;

    let errors = document.getElementsByClassName("error");

    for (let i = 0; i < errors.length; i++) {
        errors[i].innerHTML = "";
    }

    document.getElementById("ratingValue").innerHTML = "5";
}
function validateForm() {

    let valid = true;

    if (!validateUserID()) valid = false;
    if (!validateFirstName()) valid = false;
    if (!validateLastName()) valid = false;
    if (!validateMiddleInitial()) valid = false;
    if (!validateDOB()) valid = false;
    if (!formatSSN()) valid = false;
    if (!validateAddress1()) valid = false;
    if (!validateAddress2()) valid = false;
    if (!validateCity()) valid = false;
    if (!validateState()) valid = false;
    if (!validateZip()) valid = false;
    if (!formatPhone()) valid = false;
    if (!validateEmail()) valid = false;
    if (!validateSymptoms()) valid = false;
    if (!validateGender()) valid = false;
    if (!validateInsurance()) valid = false;
    if (!validateVaccinated()) valid = false;
    if (!validatePassword()) valid = false;
    if (!validateConfirmPassword()) valid = false;


    if (!valid) {
        alert("Please correct the highlighted errors before submitting.");
    }

    document.getElementById("submitBtn").disabled = !valid;

    if (valid) {
        saveUser();
    }

    return valid;
}

function updateSubmitButton() {

    let errors = document.getElementsByClassName("error");
    let hasErrors = false;

    for (let i = 0; i < errors.length; i++) {
        if (errors[i].innerHTML !== "") {
            hasErrors = true;
            break;
        }
    }

    document.getElementById("submitBtn").disabled = hasErrors;
}
// Fetch API function
async function loadStates() {
    const response = await fetch("states.json");
    const states = await response.json();

    const stateSelect = document.getElementById("state");

    // Keep only the "Select State" option
    stateSelect.innerHTML = '<option value="">Select State</option>';

    states.forEach(function (state) {

        const option = document.createElement("option");

        option.value = state.code;
        option.textContent = state.code + " - " + state.name;

        stateSelect.appendChild(option);

    });
}
function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));

    document.cookie =
        name + "=" + value +
        ";expires=" + date.toUTCString() +
        ";path=/";
}

function getCookie(name) {

    let cookieName = name + "=";

    let cookies = document.cookie.split(";");

    for (let cookie of cookies) {

        cookie = cookie.trim();

        if (cookie.indexOf(cookieName) == 0) {
            return cookie.substring(cookieName.length);
        }
    }

    return "";
}

function checkCookie() {

    let firstName = getCookie("firstName");

    if (firstName != "") {

        document.getElementById("welcomeMessage").innerHTML =
            "Welcome back, " + firstName + "!";

        document.getElementById("firstName").value = firstName;

        document.getElementById("newUserSection").innerHTML =
            '<label><input type="checkbox" onclick="newUser()"> Not ' +
            firstName +
            '? Start as New User</label>';

    } else {

        document.getElementById("welcomeMessage").innerHTML =
            "Welcome New User!";

        document.getElementById("newUserSection").innerHTML = "";
    }

}

window.onload = async function () {

    await loadStates();

    loadFields();

    checkCookie();

};
function saveUser() {

    if (document.getElementById("rememberMe").checked) {

        let firstName = document.getElementById("firstName").value;

        setCookie("firstName", firstName, 2);

    } else {

        setCookie("firstName", "", -1);

    }

}
function newUser() {

    // Delete the cookie
    setCookie("firstName", "", -1);

    // Clear all local storage
    localStorage.clear();

    // Reset the form
    document.forms[0].reset();

    // Change welcome message
    document.getElementById("welcomeMessage").innerHTML =
        "Welcome New User!";

    // Remove the "Not Alison?" checkbox
    document.getElementById("newUserSection").innerHTML = "";

    // Clear the First Name field
    document.getElementById("firstName").value = "";
}
function saveField(field) {
    localStorage.setItem(field.id, field.value);
}
function loadFields() {

    let ids = [
        "firstName",
        "lastName",
        "middleInitial",
        "address1",
        "address2",
        "city",
        "state",
        "zip",
        "phone",
        "email",
        "symptoms",
        "healthRating"
    ];

    ids.forEach(function (id) {

        let value = localStorage.getItem(id);

        if (value) {
            document.getElementById(id).value = value;
        }

    });

    // Restore Health Rating number
    updateRating();

    // Restore radio buttons
    ["gender", "insurance", "vaccinated"].forEach(function (name) {

        let value = localStorage.getItem(name);

        if (value) {

            let radio = document.querySelector(
                'input[name="' + name + '"][value="' + value + '"]'
            );

            if (radio) {
                radio.checked = true;
            }

        }

    });

    // Restore Medical History checkboxes
    let history =
        JSON.parse(localStorage.getItem("medicalHistory") || "[]");

    document.querySelectorAll('input[type="checkbox"]').forEach(function (box) {

        if (history.includes(box.value)) {
            box.checked = true;
        }

    });

}

function saveRadio(name) {

    let selected =
        document.querySelector('input[name="' + name + '"]:checked');

    if (selected) {
        localStorage.setItem(name, selected.value);
    }

}

function saveMedicalHistory() {

    let history = [];

    document.querySelectorAll('input[type="checkbox"]').forEach(function (box) {

        if (box.checked && box.id !== "rememberMe") {
            history.push(box.value);
        }

    });

    localStorage.setItem("medicalHistory", JSON.stringify(history));

}