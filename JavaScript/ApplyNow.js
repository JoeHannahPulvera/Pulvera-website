
// Get the form and buttons
const applicationForm = document.getElementById("applicationForm");
const clearBtn = document.getElementById("clearBtn");

// Get all required input areas
const inputs = applicationForm.querySelectorAll(
    "input[required], select[required], textarea[required]"
);


// SUBMIT APPLICATION
applicationForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    let isComplete = true;

    // Check all required fields
    inputs.forEach(function(input) {

        if (input.type === "checkbox") {

            if (!input.checked) {
                input.style.border = "2px solid red";
                isComplete = false;
            } else {
                input.style.border = "";
            }

        } else if (input.type === "file") {

            if (input.files.length === 0) {
                input.style.border = "2px solid red";
                isComplete = false;
            } else {
                input.style.border = "";
            }

        } else {

            if (input.value.trim() === "" || !input.checkValidity()) {
                input.style.border = "2px solid red";
                isComplete = false;
            } else {
                input.style.border = "";
            }

        }

    });

    // If information is incomplete
    if (!isComplete) {
        alert("Incomplete Information");
    }

    // If all required information is complete
    else {

        alert("Application Submitted Successfully! Thank you for applying to GlimmerTech AI.");

        // Clear all form fields
        applicationForm.reset();

        // Remove red borders
        inputs.forEach(function(input) {
            input.style.border = "";
        });

    }

});


// CLEAR FORM BUTTON
clearBtn.addEventListener("click", function() {

    // Remove red borders
    inputs.forEach(function(input) {
        input.style.border = "";
    });

});


// REMOVE RED BORDER WHEN USER STARTS FILLING THE FIELD
inputs.forEach(function(input) {

    input.addEventListener("input", function() {

        if (input.value.trim() !== "" && input.checkValidity()) {
            input.style.border = "";
        }

    });

    input.addEventListener("change", function() {

        if (input.type === "checkbox") {

            if (input.checked) {
                input.style.border = "";
            }

        } else if (input.type === "file") {

            if (input.files.length > 0) {
                input.style.border = "";
            }

        } else if (input.value !== "" && input.checkValidity()) {
            input.style.border = "";
        }

    });

});
