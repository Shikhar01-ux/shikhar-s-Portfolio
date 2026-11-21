
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. LOADING ANIMATION
    // =====================================

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("hidden");
        }, 350);
    });

    // Fallback
    setTimeout(() => {
        loader?.classList.add("hidden");
    }, 1800);


    // =====================================
    // 2. NAVBAR ELEMENTS
    // =====================================

    const header = document.querySelector(".site-header");

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.getElementById("navLinks");

    const navItems = [...document.querySelectorAll(".nav-link")];

    const backToTop = document.getElementById("backToTop");


    // =====================================
    // 3. MOBILE HAMBURGER MENU
    // =====================================

    const closeMenu = () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    };


    menuToggle.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Open navigation menu"
                : "Close navigation menu"
        );

        navLinks.classList.toggle("open", !isOpen);

    });


    // Close menu after clicking a link

    navItems.forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // Close menu using Escape key

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // Close menu by clicking outside

    document.addEventListener("click", event => {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });


    // =====================================
    // 4. STICKY NAVBAR + ACTIVE NAVIGATION
    // =====================================

    const sections = [
        ...document.querySelectorAll("main section[id]")
    ];


    const onScroll = () => {

        const y = window.scrollY;

        // Sticky navbar background

        header.classList.toggle("scrolled", y > 24);


        // Back to top visibility

        backToTop.classList.toggle("visible", y > 550);


        // Active navigation

        let current = "home";

        sections.forEach(section => {

            if (y >= section.offsetTop - 160) {

                current = section.id;

            }

        });


        navItems.forEach(link => {

            const active =
                link.getAttribute("href") === `#${current}`;

            link.classList.toggle("active", active);

            if (active) {

                link.setAttribute("aria-current", "page");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    };


    window.addEventListener("scroll", onScroll, {
        passive: true
    });

    onScroll();


    // =====================================
    // 5. BACK TO TOP BUTTON
    // =====================================

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =====================================
    // 6. TYPING ANIMATION
    // =====================================

    const typedRole = document.getElementById("typedRole");


    const roles = [

        "MERN Stack Developer",

        "Full Stack Web Developer",

        "Java Programmer",

        "Problem Solver"

    ];


    let roleIndex = 0;

    let charIndex = roles[0].length;

    let deleting = true;


    const type = () => {

        const current = roles[roleIndex];


        if (deleting) {

            charIndex--;

            typedRole.textContent =
                current.slice(0, Math.max(0, charIndex));


            if (charIndex <= 0) {

                deleting = false;

                roleIndex = (roleIndex + 1) % roles.length;

            }

            setTimeout(type, 45);

        } else {

            const next = roles[roleIndex];

            charIndex++;

            typedRole.textContent =
                next.slice(0, charIndex);


            if (charIndex >= next.length) {

                deleting = true;

                setTimeout(type, 1550);

            } else {

                setTimeout(type, 75);

            }

        }

    };


    // Respect reduced motion settings

    if (
        !window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        setTimeout(type, 1700);

    }


    // =====================================
    // 7. SCROLL REVEAL ANIMATION
    // =====================================

    const revealItems = document.querySelectorAll(".reveal");


    if (
        "IntersectionObserver" in window &&
        !window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        const revealObserver = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        revealObserver.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


        revealItems.forEach(item => {

            revealObserver.observe(item);

        });

    } else {

        revealItems.forEach(item => {

            item.classList.add("visible");

        });

    }


    // =====================================
    // 8. CUSTOM CURSOR GLOW
    // =====================================

    const cursorGlow = document.getElementById("cursorGlow");


    if (
        window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches
    ) {

        cursorGlow.style.opacity = "1";


        window.addEventListener("pointermove", event => {

            cursorGlow.style.left = `${event.clientX}px`;

            cursorGlow.style.top = `${event.clientY}px`;

        }, {
            passive: true
        });

    }


    // =====================================
    // 9. CONTACT FORM VALIDATION
    // =====================================

    const form = document.getElementById("contactForm");

    const status = document.getElementById("formStatus");


    const fields = {

        name: {

            input: document.getElementById("name"),

            error: document.getElementById("nameError"),

            validate: value => value.trim().length >= 2,

            message: "Please enter at least 2 characters."

        },


        email: {

            input: document.getElementById("email"),

            error: document.getElementById("emailError"),

            validate: value =>
                /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),

            message: "Enter a valid email address."

        },


        subject: {

            input: document.getElementById("subject"),

            error: document.getElementById("subjectError"),

            validate: value => value.trim().length >= 3,

            message: "Subject must be at least 3 characters."

        },


        message: {

            input: document.getElementById("message"),

            error: document.getElementById("messageError"),

            validate: value => value.trim().length >= 10,

            message: "Message must be at least 10 characters."

        }

    };


    // Validate individual fields

    const validateField = field => {

        const valid = field.validate(field.input.value);


        field.input.classList.toggle(
            "invalid",
            !valid
        );


        field.input.setAttribute(
            "aria-invalid",
            String(!valid)
        );


        field.error.textContent =
            valid ? "" : field.message;


        return valid;

    };


    // Input and blur events

    Object.values(fields).forEach(field => {


        field.input.addEventListener("blur", () => {

            validateField(field);

        });


        field.input.addEventListener("input", () => {

            if (
                field.input.classList.contains("invalid")
            ) {

                validateField(field);

            }


            status.className = "form-status";

            status.textContent =
                "Demo form: validation only. Connect a backend or form service to deliver messages.";

        });

    });


    // Submit event

    form.addEventListener("submit", event => {

        event.preventDefault();


        const valid = Object.values(fields)

            .map(validateField)

            .every(Boolean);


        if (!valid) {

            status.className = "form-status error";

            status.textContent =
                "Please fix the highlighted fields before continuing.";


            form.querySelector(".invalid")?.focus();

            return;

        }


        status.className = "form-status success";

        status.textContent =
            "Your details look good. This demo does not send messages yet — connect a backend or form service to enable delivery.";

    });


    // =====================================
    // 10. AUTOMATIC COPYRIGHT YEAR
    // =====================================

    document.getElementById("year").textContent =
        new Date().getFullYear();


    // =====================================
    // 11. PROJECT DEMO PLACEHOLDERS
    // =====================================

    document.querySelectorAll(".placeholder-link").forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();


            const statusMessage = document.createElement("span");

            statusMessage.className = "demo-hint";

            statusMessage.textContent =
                "Add your deployed project URL here.";


            link.parentElement.append(statusMessage);


            setTimeout(() => {

                statusMessage.remove();

            }, 2600);

        });

    });

});
