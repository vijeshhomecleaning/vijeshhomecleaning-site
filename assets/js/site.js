/* Site-wide helpers loaded on every page after main.js. */
document.addEventListener("DOMContentLoaded", function () {
    // Build mailto links at runtime so the address isn't in the HTML for scrapers.
    document.querySelectorAll(".js-email-link").forEach(function (link) {
        var email = link.dataset.user + "@" + link.dataset.domain;
        link.setAttribute("href", "mailto:" + email);
        link.textContent = email;
    });
});
