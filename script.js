document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        document
            .querySelector(link.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});


document.querySelectorAll(".menu-card").forEach((card) => {
    console.log(card);
    card.addEventListener("click", () => {
        // Optional: Close any other card that is already open
        // card.forEach((c) => {
        //     if (c !== card) c.classList.remove("expanded");
        // });

        // Toggle the clicked card
        card.classList.toggle("expanded");
    });
    card.addEventListener("mouseenter", () => {
        card.style.borderColor = "#f5c77a";
    });
    card.addEventListener("mouseleave", () => {
        card.style.borderColor = "rgba(255,215,130,0.15)";
    });
});
