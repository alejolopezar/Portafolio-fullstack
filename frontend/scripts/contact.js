export function initContactForm() {

    const contactForm = document.getElementById("contact-form");

    // Only execute on the Contact page
    if (!contactForm) return;

    const formStatus = document.getElementById("form-status");
    const submitButton = document.getElementById("contact-button");

    const recipientEmail = "alejoworker@gmail.com";

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "";

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());

        data._subject = "New message from my portfolio";
        data._template = "table";

        try {

            const response = await fetch(
                `https://formsubmit.co/ajax/${recipientEmail}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(data)
                }
            );

            const result = await response.json();

            if (!response.ok || result.success === false) {
                throw new Error("Message could not be sent.");
            }

            formStatus.textContent =
                "Your message has been sent successfully! 💙";

            contactForm.reset();

        } catch (error) {

            console.error("Contact form error:", error);

            formStatus.textContent =
                "Something went wrong. Please try again.";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message";

        }

    });
}