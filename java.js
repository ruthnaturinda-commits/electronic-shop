// Get the form and feedback paragraph from the page
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

// Listen for when the user clicks "Send Message" (submits the form)
contactForm.addEventListener("submit", function (event) {
    // Stop the page from refreshing
    event.preventDefault();

    // Get the values typed into the inputs and remove extra spaces
    const fullName = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Reset previous message styles
    feedback.className = "feedback-msg";
    feedback.textContent = "";

    // 1. Check if any field is empty
    if (fullName === "" || phone === "" || email === "" || message === "") {
        feedback.textContent = "Please fill in all fields before sending.";
        feedback.classList.add("error");
        return;
    }

    // 2. Check if the phone number has at least 10 digits
    if (phone.length < 10) {
        feedback.textContent = "Please enter a valid phone number (at least 10 digits).";
        feedback.classList.add("error");
        return;
    }

    // 3. Basic email check (must contain @ and .)
    if (!email.includes("@") || !email.includes(".")) {
        feedback.textContent = "Please enter a valid email address.";
        feedback.classList.add("error");
        return;
    }

    // 4. If everything is valid, show success message and clear the form
    feedback.textContent = "Message sent! Thank you, " + fullName + ". We will contact you soon.";
    feedback.classList.add("success");
    contactForm.reset();
});