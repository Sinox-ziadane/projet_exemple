function scrollToMenu() {
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

// Message après envoi du formulaire
const form = document.getElementById("contactForm");
const msg = document.getElementById("successMsg");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    msg.textContent = "Votre message a été envoyé avec succès !";
    form.reset();
});
