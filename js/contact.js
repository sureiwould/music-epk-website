
// Phone number formatting
const phoneInput = document.getElementById("phone");

phoneInput.addEventListener("input", function () {
    let numbers = phoneInput.value.replace(/\D/g, "").slice(0, 10);

    if (numbers.length > 6) {
        phoneInput.value = numbers.slice(0, 3) + "-" +
                           numbers.slice(3, 6) + "-" +
                           numbers.slice(6);
    } else if (numbers.length > 3) {
        phoneInput.value = numbers.slice(0, 3) + "-" +
                           numbers.slice(3);
    } else {
        phoneInput.value = numbers;
    }
});

// Formspree submission
const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    formStatus.textContent = "Sending inquiry...";
    submitButton.disabled = true;

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            formStatus.textContent =
                "Thank you! Your inquiry has been sent.";
            form.reset();
        } else {
            formStatus.textContent =
                "Unable to send your inquiry. Please try again.";
        }
    } catch (error) {
        formStatus.textContent =
            "A connection error occurred. Please try again.";
    } finally {
        submitButton.disabled = false;
    }
});
