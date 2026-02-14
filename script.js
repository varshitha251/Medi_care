document.addEventListener("DOMContentLoaded", function () {

    function scrollToBooking() {
        document.getElementById("bookingSection").scrollIntoView({
            behavior: "smooth"
        });
    }

    document.querySelector(".nav-btn").addEventListener("click", scrollToBooking);
    document.querySelector(".hero-btn").addEventListener("click", scrollToBooking);

    document.querySelectorAll(".book-btn").forEach(button => {
        button.addEventListener("click", function () {
            const doctorName = this.getAttribute("data-doctor");
            document.getElementById("doctorName").value = doctorName;
            scrollToBooking();
        });
    });

    document.getElementById("bookingForm").addEventListener("submit", function (e) {
        e.preventDefault();

        const doctor = document.getElementById("doctorName").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        document.getElementById("message").innerHTML =
            `Appointment Confirmed with ${doctor} on ${date} at ${time}`;

        alert("Appointment Booked Successfully!");
    });

});
