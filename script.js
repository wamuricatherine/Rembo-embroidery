
// ======================================
// REMBO EMBROIDERY
// ENQUIRY FORM VALIDATION
// ======================================


// 1. Get the form and its elements

const enquiryForm = document.getElementById("enquiry-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const productInput = document.getElementById("product");
const quantityInput = document.getElementById("quantity");
const detailsInput = document.getElementById("details");

const formMessage = document.getElementById("form-message");


// 2. Listen for form submission

enquiryForm.addEventListener("submit", function(event) {

    // Prevent actual form submission
    event.preventDefault();

    // Clear previous feedback
    formMessage.textContent = "";
    formMessage.style.color = "";


    // 3. Collect and clean user input

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const product = productInput.value;
    const quantity = Number(quantityInput.value);
    const details = detailsInput.value.trim();


    // 4. Validate the inputs

    if (name === "") {
        showError("Please enter your full name.");
        nameInput.focus();
        return;
    }

    if (email === "") {
        showError("Please enter your email address.");
        emailInput.focus();
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showError("Please enter a valid email address.");
        emailInput.focus();
        return;
    }

    if (phone === "" || !/^[0-9+\s()-]{7,20}$/.test(phone)) {
        showError("Please enter a valid phone number.");
        phoneInput.focus();
        return;
    }

    if (product === "") {
        showError("Please select a product type.");
        productInput.focus();
        return;
    }

    if (
        quantityInput.value.trim() === "" ||
        !Number.isInteger(quantity) ||
        quantity < 1
    ) {
        showError("Please enter a valid quantity of at least 1.");
        quantityInput.focus();
        return;
    }

    if (details === "") {
        showError("Please describe your customization requirements.");
        detailsInput.focus();
        return;
    }


    // 5. Display successful submission feedback

    formMessage.textContent =
        "Thank you! Your enquiry has been submitted successfully.";

    formMessage.style.color = "green";

    // Clear the form after successful validation
    enquiryForm.reset();

});


// 6. Function for displaying error messages

function showError(message) {

    formMessage.textContent = message;

    formMessage.style.color = "red";

}
