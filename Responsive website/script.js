const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navmenu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

document.getElementById("year").textContent = new Date().getFullYear();
