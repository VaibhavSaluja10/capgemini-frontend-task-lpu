console.log("7-Eleven website loaded successfully");

// Example button click alert
document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll("a");

    buttons.forEach(button => {
        button.addEventListener("click", function (e) {
            if (this.getAttribute("href") === "#") {
                e.preventDefault();
                alert("Link clicked!");
            }
        });
    });
});