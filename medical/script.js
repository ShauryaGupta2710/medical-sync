
const form = document.getElementById("appointmentForm");

if (form) {
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        document.getElementById("message").innerText =
            "Thank you " + name +
            "! Your appointment details have been submitted.";

        form.reset();
    });
}
