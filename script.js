document.addEventListener("DOMContentLoaded", () => {
    const mobileMenuBtn = document.getElementById("mobile-menu");
    const navLinksContainer = document.querySelector(".nav-links");

    if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.addEventListener("click", () => {
            navLinksContainer.classList.toggle("mobile-active");

            const icon = mobileMenuBtn.querySelector("i");
            if (icon.classList.contains("fa-bars")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });

        const individualLinks = navLinksContainer.querySelectorAll("a");
        individualLinks.forEach(link => {
            link.addEventListener("click", () => {
                navLinksContainer.classList.remove("mobile-active");
                const icon = mobileMenuBtn.querySelector("i");
                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            });
        });
    }

    const sections = document.querySelectorAll("section, footer");
    const navAnchors = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.scrollY >= (sectionTop - 160)) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navAnchors.forEach(anchor => {
            anchor.classList.remove("active");
            if (anchor.getAttribute("href") === `#${currentSectionId}`) {
                anchor.classList.add("active");
            }
        });
    });
});
