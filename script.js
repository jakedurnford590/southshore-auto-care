
/* ========================================
   SOUTHSHORE AUTO CARE
   WEBSITE JAVASCRIPT

   DAY 5 - Price Estimator
   DAY 6 - Contact Form Validation
======================================== */


/* ========================================
   DAY 5 - PRICE ESTIMATOR
======================================== */

// Find the HTML elements used by the estimator

const serviceSelect =
    document.getElementById("service-select");

const vehicleSelect =
    document.getElementById("vehicle-select");

const calculateButton =
    document.getElementById("calculate-price");

const priceResult =
    document.getElementById("price-result");


// Run the calculation when the button is clicked

calculateButton.addEventListener("click", function() {

    // Get the selected service price
    const servicePrice =
        Number(serviceSelect.value);

    // Get the additional vehicle size cost
    const vehiclePrice =
        Number(vehicleSelect.value);

    // Calculate the estimated total
    const totalPrice =
        servicePrice + vehiclePrice;

    // Display the calculated price
    priceResult.textContent =
        "Your Estimated Total: £" + totalPrice.toFixed(2);

});


/* ========================================
   DAY 6 - CONTACT FORM VALIDATION
======================================== */

// Find the contact form and feedback element

const contactForm =
    document.getElementById("contact-form");

const formFeedback =
    document.getElementById("form-feedback");


// Run the validation when the form is submitted

contactForm.addEventListener("submit", function(event) {

    // Prevent the browser from reloading the page
    event.preventDefault();

    // Get the visitor's name
    const name =
        document.getElementById("contact-name").value.trim();

    // Get the email input element
    const emailField =
        document.getElementById("contact-email");

    // Get the visitor's email address
    const email =
        emailField.value.trim();

    // Get the visitor's message
    const message =
        document.getElementById("contact-message").value.trim();


    // Remove any previous feedback colours
    formFeedback.classList.remove(
        "form-error",
        "form-success"
    );


    /* CHECK 1 - NAME */

    if (name.length < 2) {

        formFeedback.textContent =
            "Please enter your name (at least 2 characters).";

        formFeedback.classList.add("form-error");

        return;
    }


    /* CHECK 2 - EMAIL ADDRESS */

    if (!email || !emailField.checkValidity()) {

        formFeedback.textContent =
            "Please enter a valid email address.";

        formFeedback.classList.add("form-error");

        return;
    }


    /* CHECK 3 - MESSAGE */

    if (message.length < 10) {

        formFeedback.textContent =
            "Please enter a message of at least 10 characters.";

        formFeedback.classList.add("form-error");

        return;
    }


    /* SUCCESS - ALL CHECKS PASSED */

    formFeedback.textContent =
        "Form checked successfully! Demo only - no message was sent.";

    formFeedback.classList.add("form-success");

});
