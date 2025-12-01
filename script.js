function openModal(imageSrc) {
    document.getElementById("imageModal").style.display = "flex";
    document.getElementById("modalImg").src = imageSrc;
}

document.addEventListener("DOMContentLoaded", function () {

    const closeBtn = document.querySelector(".close");
    if (closeBtn) {
        closeBtn.onclick = function() {
            document.getElementById("imageModal").style.display = "none";
        };
    }

    window.onclick = function(event) {
        const modal = document.getElementById("imageModal");
        if (event.target === modal) {
            modal.style.display = "none";
        }
    };
});

function sendMessage() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("status");

    if (!name || !email || !message) {
        status.style.color = "red";
        status.textContent = "Please fill out all fields.";
        return;
    }

    status.style.color = "black";
    status.textContent = "Sending message...";

    setTimeout(() => {
        status.style.color = "green";
        status.textContent = "Message sent successfully!";

        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("message").value = "";
    }, 1500);
}
