window.onload = function () {

    if (document.title.includes("Home")) {

        let hour = new Date().getHours();
        let greeting = "";

        if (hour < 12) {
            greeting = "Good Morning! Welcome to NBA 2K26!";
        } else if (hour < 18) {
            greeting = "Good Afternoon! Welcome to NBA 2K26!";
        } else {
            greeting = "Good Evening! Welcome to NBA 2K26!";
        }

        alert(greeting);
    }

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
};


function toggleFeatures() {

    const features = document.getElementById("gameFeatures");

    if (!features) return;

    if (features.style.display === "none") {
        features.style.display = "block";
    } else {
        features.style.display = "none";
    }

}


document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let subject = document.getElementById("subject").value.trim();
        let message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || subject === "" || message === "") {
            alert("Please complete all fields.");
            return;
        }

        // Simple email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Thank you! Your message has been sent.");

        form.reset();

    });

});
```
