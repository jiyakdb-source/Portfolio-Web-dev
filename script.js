// Smooth hover animation (optional)
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mouseover", () => {
        card.style.transition = "0.3s";
    });
});
