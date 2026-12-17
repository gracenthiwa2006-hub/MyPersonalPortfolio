
// ================================
// GRACE MWIKALI PORTFOLIO JAVASCRIPT
// ================================


// 1. DARK MODE TOGGLE

const themeButton = document.getElementById("theme");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "Light mode";
    } else {
        themeButton.textContent = "Dark mode";
    }
});


// 2. PROJECT FILTERING

const filterButtons = document.querySelectorAll(".filters button");
const projects = document.querySelectorAll(".project");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Remove active state from all buttons
        filterButtons.forEach(btn => {
            btn.setAttribute("aria-pressed", "false");
        });

        // Activate selected button
        this.setAttribute("aria-pressed", "true");

        const filter = this.dataset.f;

        // Show or hide projects
        projects.forEach(project => {

            const category = project.dataset.cat;

            if (filter === "all" || category === filter) {
                project.style.display = "block";
            } else {
                project.style.display = "none";
            }

        });

    });

});


// 3. AUTOMATIC FOOTER YEAR

const yearElement = document.getElementById("y");

yearElement.textContent = new Date().getFullYear();


// 4. CONTACT FORM

const contactForm = document.getElementById("cf");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get form values
    const name = document.getElementById("n").value.trim();
    const email = document.getElementById("e").value.trim();
    const message = document.getElementById("m").value.trim();

    // Validate empty fields
    if (name === "" || email === "" || message === "") {
        alert("Please fill in all the fields.");
        return;
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Prepare email
    const subject = encodeURIComponent(
        "Portfolio Contact from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    // Open user's email application
    const mailtoLink =
        "mailto:gracenthiwa6@gmail.com" +
        "?subject=" + subject +
        "&body=" + body;

    window.location.href = mailtoLink;

    alert("Your email application is opening. Please send the message there.");

    // Reset form
    contactForm.reset();

});


// 5. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});
