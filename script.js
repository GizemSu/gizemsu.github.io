
// ---------- Navigation Links ----------

const navLinks = document.querySelectorAll("nav ul a");

navLinks.forEach(link => {
    link.addEventListener("click", function(event) {

        const section = document.querySelector(
            this.getAttribute("href")
        );

        if (section) {
            event.preventDefault();

            section.scrollIntoView({
                behavior: "smooth"
            });

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");
        }
    });
});


// ---------- Active Navigation ----------

window.addEventListener("scroll", function() {

    const sections = document.querySelectorAll("section[id]");
    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});


// ---------- Header Shadow ----------

const header = document.querySelector("header");

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 25px rgba(0,0,0,0.3)";
    } else {
        header.style.boxShadow = "none";
    }
});


// ---------- Scroll Animations ----------

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});


// ---------- Website Ready ----------

document.addEventListener("DOMContentLoaded", function() {

    document.querySelector('nav a[href="#home"]')
        ?.classList.add("active");

    console.log("Portfolio successfully loaded.");

});
