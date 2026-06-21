function toggleMenu() {
    document.getElementById("nav-links").classList.toggle("show");
}

document.getElementById("contactForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    alert(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );
});