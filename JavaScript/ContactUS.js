
// Get the form and buttons
const contactForm = document.getElementById("contactForm");
const sendBtn = document.getElementById("sendBtn");
const cancelBtn = document.getElementById("cancelBtn");

// Get all input areas
const inputs = contactForm.querySelectorAll("input, textarea");

// SEND BUTTON
sendBtn.addEventListener("click", function() {

    let isComplete = true;

    // Check if all input areas are filled
    inputs.forEach(function(input) {

        if (input.value.trim() === "" || !input.checkValidity()) {
            input.style.border = "2px solid red";
            isComplete = false;
        } else {
            input.style.border = "";
        }

    });

    // If information is incomplete
    if (!isComplete) {
        alert("Incomplete Information");
    } 
    
    // If all information is complete
    else {
        alert("Message Sent! Please check your email.");

        // Clear all input areas
        contactForm.reset();

        // Remove red borders
        inputs.forEach(function(input) {
            input.style.border = "";
        });
    }

});


// CANCEL BUTTON
cancelBtn.addEventListener("click", function() {

    // Clear all input areas
    contactForm.reset();

    // Remove red borders
    inputs.forEach(function(input) {
        input.style.border = "";
    });

});
