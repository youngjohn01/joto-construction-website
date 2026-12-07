const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("active");
});

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const whatsappNumber = "2347062986830";

        const whatsappMessage =
            "Hello JOTO Construction Company Ltd!\n\n" +
            "Full Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Phone: " + phone + "\n" +
            "Subject: " + subject + "\n\n" +
            "Message: " + message;

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.location.href = whatsappURL;
    });
}

// JOTO QUOTE FORM - WHATSAPP INTEGRATION

const quoteForm = document.getElementById("quote-form");

if (quoteForm) {

    quoteForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("quote-name").value.trim();
        const phone = document.getElementById("quote-phone").value.trim();
        const email = document.getElementById("quote-email").value.trim();
        const projectType = document.getElementById("project-type").value;
        const location = document.getElementById("project-location").value.trim();
        const budget = document.getElementById("project-budget").value || "Not specified";
        const details = document.getElementById("project-details").value.trim();

        const whatsappNumber = "2347062986830";

        const whatsappMessage =
            "Hello JOTO Construction Company Ltd!\n\n" +
            "I would like to make an enquiry about your services.\n\n" +

            "CLIENT DETAILS\n" +
            "Name: " + name + "\n" +
            "Phone: " + phone + "\n" +
            "Email: " + email + "\n\n" +

            "ENQUIRY DETAILS\n" +
            "Service Required: " + projectType + "\n" +
            "Preferred Location: " + location + "\n" +
            "Estimated Budget: " + budget + "\n" +
            "Additional Details: " + details + "\n\n" +

            "I look forward to hearing from you. Thank you.";

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.location.href = whatsappURL;

    });

}