const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = form.querySelector('button[type="submit"]');

        const data = {
            name: document.getElementById("name").value.trim(),
            company: document.getElementById("company").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            service: document.getElementById("service").value,
            message: document.getElementById("message").value.trim()
        };

        if (!data.name || !data.email || !data.service || !data.message) {
            alert("Please complete all required fields.");
            return;
        }

        submitButton.textContent = "Sending...";
        submitButton.disabled = true;

        try {
            await fetch(
                "https://script.google.com/macros/s/AKfycbz5ClxAGRi3RDvqscVHWOSbgomjA_uToYXcBPbqbUlw-aYwDK2cDG-9HznAbChoD0Y/exec",
                {
                    method: "POST",
                    mode: "no-cors",
                    body: JSON.stringify(data)
                }
            );

            form.reset();

            window.location.href = "success.html";

        } catch (error) {
            console.error("Form submission error:", error);

            alert(
                "Something went wrong while sending your enquiry. Please try again."
            );

            submitButton.textContent = "Send Enquiry";
            submitButton.disabled = false;
        }
    });
}