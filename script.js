
document.addEventListener("DOMContentLoaded", () => {
    // Show the website
    document.body.classList.add("page-loaded");

    // Animation styles
    const animationStyles = document.createElement("style");

    animationStyles.textContent = `
        .reveal {
            opacity: 0 !important;
            transform: translate3d(-100px, 0, 0) !important;
            filter: blur(5px);
            transition:
                opacity 0.9s ease,
                transform 1s cubic-bezier(0.16, 1, 0.3, 1),
                filter 0.9s ease !important;
            transition-delay: var(--reveal-delay, 0ms) !important;
            will-change: opacity, transform, filter;
        }

        .reveal.from-right {
            transform: translate3d(100px, 0, 0) !important;
        }

        .reveal.active {
            opacity: 1 !important;
            transform: translate3d(0, 0, 0) !important;
            filter: blur(0);
        }
    `;

    document.head.appendChild(animationStyles);

    // Find every animated element
    const elements = document.querySelectorAll(".reveal");

    elements.forEach((element, index) => {
        // Images enter from the right
        if (element.matches(".hero-image, .modeling-image")) {
            element.classList.add("from-right");
        }

        // Alternate identity cards
        if (element.classList.contains("identity-item")) {
            const siblings = [...element.parentElement.children];
            const position = siblings.indexOf(element);

            if (position % 2 === 1) {
                element.classList.add("from-right");
            }
        }

        // Alternate creative cards
        if (element.classList.contains("feature-card")) {
            const siblings = [...element.parentElement.children];
            const position = siblings.indexOf(element);

            if (position % 2 === 1) {
                element.classList.add("from-right");
            }
        }

        // Slight stagger between elements
        element.style.setProperty(
            "--reveal-delay",
            `${(index % 4) * 100}ms`
        );

        element.classList.remove("active");
    });

    // Reveal elements as they enter the screen
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                } else {
                    // Reset after leaving the screen.
                    // This allows the animation to replay.
                    entry.target.classList.remove("active");
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: "0px 0px -8% 0px"
        });

        elements.forEach((element) => observer.observe(element));
    } else {
        // Fallback for older browsers
        function revealOnScroll() {
            elements.forEach((element) => {
                const position = element.getBoundingClientRect();

                if (position.top < window.innerHeight * 0.92 &&
                    position.bottom > 0) {
                    element.classList.add("active");
                } else {
                    element.classList.remove("active");
                }
            });
        }

        window.addEventListener("scroll", revealOnScroll);
        revealOnScroll();
    }

    // Active navigation
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".navbar nav a");

    function updateActiveNavigation() {
        let currentSection = "";

        sections.forEach((section) => {
            if (window.scrollY >= section.offsetTop - 200) {
                currentSection = section.id;
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle(
                "active-link",
                link.getAttribute("href") === `#${currentSection}`
            );
        });
    }

    window.addEventListener("scroll", updateActiveNavigation, {
        passive: true
    });

    updateActiveNavigation();

    // Automatic footer year
    const footerText = document.querySelector("footer p");

    if (footerText) {
        footerText.textContent =
            `© ${new Date().getFullYear()} DEREK. ALL RIGHTS RESERVED.`;
    }
});
