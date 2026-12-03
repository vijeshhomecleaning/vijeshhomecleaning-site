/* Site-wide helpers loaded on every page after main.js. */
(function () {
    // Google Ads conversion for a booking request. Paste the label from
    // Google Ads > Goals > Conversions > (your "Submit lead form" action) > Tag setup,
    // the part after the slash in "AW-17753721443/XXXXXXXX". Leave empty to skip.
    var ADS_ID = "AW-17753721443";
    var LEAD_CONVERSION_LABEL = "";

    function send(eventName, params) {
        if (typeof window.gtag === "function") window.gtag("event", eventName, params || {});
    }

    window.HyzenClean = {
        // Call after a booking form was sent successfully.
        trackLead: function (service) {
            send("generate_lead", { service: service || "" });
            if (LEAD_CONVERSION_LABEL) send("conversion", { send_to: ADS_ID + "/" + LEAD_CONVERSION_LABEL });
        },
        // After a booking form is sent: remember who booked, then show thank-you.html.
        // Called with no arguments for spam, so no lead is recorded.
        goToThankYou: function (name, service) {
            try {
                if (name) sessionStorage.setItem("hyzenLead", JSON.stringify({ name: name, service: service || "" }));
            } catch (e) { /* storage blocked: the page still shows a generic thank-you */ }
            window.location.href = "thank-you.html";
        },
        // True when the hidden honeypot field was filled in, i.e. a bot sent the form.
        isSpam: function (form) {
            var trap = form && form.querySelector(".js-hp");
            return !!(trap && trap.value);
        }
    };

    document.addEventListener("DOMContentLoaded", function () {
        // Build mailto links at runtime so the address isn't in the HTML for scrapers.
        document.querySelectorAll(".js-email-link").forEach(function (link) {
            var email = link.dataset.user + "@" + link.dataset.domain;
            link.setAttribute("href", "mailto:" + email);
            link.textContent = email;
        });

        // Count taps on Call / WhatsApp buttons as contact events.
        document.addEventListener("click", function (e) {
            var link = e.target.closest && e.target.closest("a[href]");
            if (!link) return;
            var href = link.getAttribute("href");
            if (href.indexOf("tel:") === 0) send("contact", { method: "phone" });
            else if (href.indexOf("wa.me/") !== -1) send("contact", { method: "whatsapp" });
        });

        // Thank-you page: personalise it and count the booking as a conversion once.
        var thanks = document.getElementById("thankYou");
        if (thanks) {
            var lead = null;
            try {
                lead = JSON.parse(sessionStorage.getItem("hyzenLead") || "null");
                sessionStorage.removeItem("hyzenLead");
            } catch (e) { lead = null; }
            if (lead) {
                var first = String(lead.name).split(" ")[0];
                if (first) document.getElementById("thankName").textContent = ", " + first;
                if (lead.service) {
                    document.getElementById("thankService").textContent = " for " + lead.service.toLowerCase();
                }
                window.HyzenClean.trackLead(lead.service);
            }
        }

        // Preselect the service when arriving from a "Book This Service" link (?service=...).
        var wanted = new URLSearchParams(window.location.search).get("service");
        if (wanted) {
            document.querySelectorAll("#appointmentForm select").forEach(function (select) {
                Array.prototype.forEach.call(select.options, function (opt) {
                    if (opt.value === wanted) select.value = wanted;
                });
            });
        }
    });
})();
