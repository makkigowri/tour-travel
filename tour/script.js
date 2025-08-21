document.addEventListener("DOMContentLoaded", function() {
    const forms = document.querySelectorAll("form.colorlib-form");

    forms.forEach(form => {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            const formData = new FormData(form);
            const data = {};
            formData.forEach((value, key) => data[key] = value);

            fetch("/submit-form", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })
            .then(res => res.json())
            .then(res => alert(res.message))
            .catch(err => alert("Error submitting form"));
        });
    });

    const subscribeForm = document.querySelector(".qbstp-header-subscribe");
    if (subscribeForm) {
        subscribeForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const email = document.getElementById("email").value;

            fetch("/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email })
            })
            .then(res => res.json())
            .then(res => alert(res.message))
            .catch(err => alert("Subscription failed"));
        });
    }
});
