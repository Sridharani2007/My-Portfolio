// Smooth scrolling
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Welcome message
window.addEventListener("load", () => {
    console.log("Welcome to Sri Dharani's Portfolio!");
});

// Section hover animation
document.querySelectorAll("section").forEach(section => {
    section.addEventListener("mouseenter", () => {
        section.style.transform = "translateY(-5px)";
        section.style.transition = "0.3s";
    });

    section.addEventListener("mouseleave", () => {
        section.style.transform = "translateY(0)";
    });
});