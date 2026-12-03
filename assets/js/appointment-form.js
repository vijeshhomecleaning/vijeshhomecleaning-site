/* Appointment request form: validates and posts {name, phone, service, location}
   to the Make.com webhook. Used by pages with <form id="appointmentForm"> that
   follow the markup on appointment.html (index.html and contact.html still use
   their own inline copies of this logic). */
document.addEventListener("DOMContentLoaded", function () {
    var WEBHOOK_URL = "https://hook.eu1.make.com/nnn2opwv8k44vs7fbkr4683xulli6rpw";
    var form = document.getElementById("appointmentForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        e.stopPropagation();

        form.querySelectorAll(".text-danger").forEach(function (el) { el.innerText = ""; });
        var formMsg = document.getElementById("formMessages");
        formMsg.innerText = "";
        formMsg.className = "form-messages mb-0 mt-3";

        var name = document.getElementById("name").value.trim();
        var phone = document.getElementById("phone").value.trim();
        var service = document.getElementById("subject").value;
        var location = document.getElementById("location").value.trim();

        var hasError = false;
        function fail(id, text) {
            document.getElementById(id).innerText = text;
            hasError = true;
        }

        if (!name) fail("error-name", "Name is required");
        if (!phone) fail("error-phone", "Phone number is required");
        else if (!/^[6-9][0-9]{9}$/.test(phone)) fail("error-phone", "Enter valid 10-digit mobile number");
        if (!service) fail("error-subject", "Please select a service");
        if (!location) fail("error-location", "Location is required");
        if (hasError) return;

        // Bots fill the hidden honeypot field: pretend it worked but send nothing.
        if (window.HyzenClean && window.HyzenClean.isSpam(form)) {
            formMsg.innerText = "Appointment request sent successfully!";
            formMsg.classList.add("success");
            form.reset();
            if (window.HyzenClean) window.HyzenClean.goToThankYou();
            return;
        }

        fetch(WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: name, phone: phone, service: service, location: location })
        })
            .then(function (response) {
                if (!response.ok) throw new Error("Request failed");
                formMsg.innerText = "Appointment request sent successfully!";
                formMsg.classList.add("success");
                form.reset();
                if (window.HyzenClean) window.HyzenClean.goToThankYou(name, service);
            })
            .catch(function () {
                formMsg.innerText = "Failed to send request. Please try again.";
                formMsg.classList.add("error");
            });
    });
});
