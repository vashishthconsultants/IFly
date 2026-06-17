/* ==========================================================
   IFLY
   SCRIPT.JS
   MOBILE-FIRST
   NO LIBRARIES
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==================================================
       LOADER
    ================================================== */

    const loader = document.getElementById("loader");
    const progressFill = document.querySelector(".loader-progress-fill");

    let progress = 0;

    const loaderInterval = setInterval(() => {

        progress += Math.random() * 15;

        if (progress >= 100) {

            progress = 100;
            progressFill.style.width = progress + "%";

            clearInterval(loaderInterval);

            setTimeout(() => {

                loader.classList.add("hidden");

            }, 500);

            return;
        }

        progressFill.style.width = progress + "%";

    }, 120);

    /* ==================================================
       MOBILE MENU
    ================================================== */

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (mobileMenuBtn && mobileMenu) {

        mobileMenuBtn.addEventListener("click", () => {

            mobileMenu.classList.toggle("active");

            mobileMenuBtn.innerHTML =
                mobileMenu.classList.contains("active")
                    ? "✕"
                    : "☰";
        });

        mobileMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.remove("active");
                mobileMenuBtn.innerHTML = "☰";

            });

        });
    }

    /* ==================================================
       HEADER HIDE / SHOW
    ================================================== */

    const header = document.getElementById("header");

    let lastScroll = 0;

    window.addEventListener("scroll", () => {

        const currentScroll = window.pageYOffset;

        if (currentScroll > 80) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        if (currentScroll > lastScroll && currentScroll > 150) {

            header.classList.add("hide");

        } else {

            header.classList.remove("hide");

        }

        lastScroll = currentScroll;

    });

    /* ==================================================
       REVEAL ANIMATION
    ================================================== */

    const revealElements =
        document.querySelectorAll(".reveal");

    const revealObserver =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                }

            });

        }, {
            threshold: 0.15
        });

    revealElements.forEach(el => {

        revealObserver.observe(el);

    });

    /* ==================================================
       COUNTERS
    ================================================== */

    const counters =
        document.querySelectorAll(".counter");

    const counterObserver =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const counter = entry.target;

                const target =
                    +counter.dataset.target;

                let count = 0;

                const increment =
                    target / 120;

                const updateCounter = () => {

                    count += increment;

                    if (count < target) {

                        counter.innerText =
                            Math.floor(count)
                                .toLocaleString();

                        requestAnimationFrame(
                            updateCounter
                        );

                    } else {

                        counter.innerText =
                            target.toLocaleString();

                    }
                };

                updateCounter();

                counterObserver.unobserve(counter);

            });

        }, {
            threshold: 0.4
        });

    counters.forEach(counter => {

        counterObserver.observe(counter);

    });

    /* ==================================================
       IMPACT CARDS
    ================================================== */

    const impactCards =
        document.querySelectorAll(".impact-card");

    impactCards.forEach(card => {

        card.addEventListener("click", () => {

            impactCards.forEach(other => {

                if (other !== card) {

                    other.classList.remove("active");

                }

            });

            card.classList.toggle("active");

        });

    });

    /* ==================================================
       SMOOTH SCROLL
    ================================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener("click", e => {

                const targetId =
                    anchor.getAttribute("href");

                const target =
                    document.querySelector(targetId);

                if (!target) return;

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            });

        });

    /* ==================================================
       BUTTON RIPPLE
    ================================================== */

    document.querySelectorAll(".btn")
        .forEach(button => {

            button.addEventListener("click", e => {

                const ripple =
                    document.createElement("span");

                const rect =
                    button.getBoundingClientRect();

                const size =
                    Math.max(rect.width, rect.height);

                ripple.style.width =
                    ripple.style.height =
                    size + "px";

                ripple.style.left =
                    e.clientX - rect.left -
                    size / 2 + "px";

                ripple.style.top =
                    e.clientY - rect.top -
                    size / 2 + "px";

                ripple.classList.add("ripple");

                button.appendChild(ripple);

                setTimeout(() => {

                    ripple.remove();

                }, 700);

            });

        });

    /* ==================================================
       HERO PARALLAX
    ================================================== */

    const hero =
        document.querySelector(".hero");

    const heroTitle =
        document.querySelector(".hero-title");

    const heroTag =
        document.querySelector(".hero-tag");

    if (hero) {

        hero.addEventListener("mousemove", e => {

            const x =
                (e.clientX / window.innerWidth - 0.5);

            const y =
                (e.clientY / window.innerHeight - 0.5);

            if (heroTitle) {

                heroTitle.style.transform =
                    `translate(${x * 15}px, ${y * 15}px)`;
            }

            if (heroTag) {

                heroTag.style.transform =
                    `translate(${x * 10}px, ${y * 10}px)`;
            }

        });

    }

    /* ==================================================
       FLOATING GLOW
    ================================================== */

    const glows =
        document.querySelectorAll(".bg-glow");

    let glowAngle = 0;

    const animateGlow = () => {

        glowAngle += 0.002;

        glows.forEach((glow, index) => {

            const radius =
                25 + index * 10;

            glow.style.transform =
                `translate(
                    ${Math.sin(glowAngle + index) * radius}px,
                    ${Math.cos(glowAngle + index) * radius}px
                )`;

        });

        requestAnimationFrame(
            animateGlow
        );
    };

    animateGlow();

    /* ==================================================
       PARTICLES
    ================================================== */

    const particlesContainer =
        document.getElementById("particles-container");

    if (particlesContainer) {

        const particleCount =
            window.innerWidth < 768
                ? 25
                : 60;

        for (let i = 0; i < particleCount; i++) {

            const particle =
                document.createElement("span");

            particle.classList.add("particle");

            particle.style.left =
                Math.random() * 100 + "%";

            particle.style.top =
                Math.random() * 100 + "%";

            particle.style.animationDuration =
                (8 + Math.random() * 10) + "s";

            particle.style.animationDelay =
                Math.random() * 5 + "s";

            particlesContainer.appendChild(
                particle
            );
        }
    }

    /* ==================================================
       TESTIMONIAL SLIDER
    ================================================== */

    const slides =
        document.querySelectorAll(".testimonial-slide");

    let currentSlide = 0;

    if (slides.length > 1) {

        setInterval(() => {

            slides[currentSlide]
                .classList.remove("active");

            currentSlide =
                (currentSlide + 1) %
                slides.length;

            slides[currentSlide]
                .classList.add("active");

        }, 5000);
    }

    /* ==================================================
       TOUCH SWIPE TESTIMONIALS
    ================================================== */

    let touchStartX = 0;
    let touchEndX = 0;

    const slider =
        document.querySelector(".testimonial-slider");

    if (slider && slides.length > 1) {

        slider.addEventListener(
            "touchstart",
            e => {

                touchStartX =
                    e.changedTouches[0].screenX;

            }
        );

        slider.addEventListener(
            "touchend",
            e => {

                touchEndX =
                    e.changedTouches[0].screenX;

                if (
                    touchStartX - touchEndX > 50
                ) {

                    slides[currentSlide]
                        .classList.remove("active");

                    currentSlide =
                        (currentSlide + 1)
                        % slides.length;

                    slides[currentSlide]
                        .classList.add("active");
                }

                if (
                    touchEndX - touchStartX > 50
                ) {

                    slides[currentSlide]
                        .classList.remove("active");

                    currentSlide =
                        (
                            currentSlide -
                            1 +
                            slides.length
                        )
                        % slides.length;

                    slides[currentSlide]
                        .classList.add("active");
                }

            }
        );
    }

    /* ==================================================
       JOIN FORM
    ================================================== */

    const joinForm =
        document.getElementById("joinForm");

    if (joinForm) {

        joinForm.addEventListener(
            "submit",
            e => {

                e.preventDefault();

                const inputs =
                    joinForm.querySelectorAll(
                        "input[required]"
                    );

                let valid = true;

                inputs.forEach(input => {

                    if (
                        input.value.trim() === ""
                    ) {

                        valid = false;

                        input.style.borderColor =
                            "#ff4d4d";
                    } else {

                        input.style.borderColor =
                            "";
                    }
                });

                if (!valid) {

                    alert(
                        "Please complete all required fields."
                    );

                    return;
                }

                alert(
                    "Welcome to IFLY. Your voice has been added to the movement."
                );

                joinForm.reset();

            }
        );
    }

    /* ==================================================
       MOUSE GLOW EFFECT
    ================================================== */

    const mouseGlow =
        document.createElement("div");

    mouseGlow.className =
        "mouse-glow";

    document.body.appendChild(
        mouseGlow
    );

    window.addEventListener(
        "mousemove",
        e => {

            mouseGlow.style.left =
                e.clientX + "px";

            mouseGlow.style.top =
                e.clientY + "px";

        }
    );

});

/* ======================================================
   RAF SCROLL PERFORMANCE
====================================================== */

let ticking = false;

window.addEventListener("scroll", () => {

    if (!ticking) {

        window.requestAnimationFrame(() => {

            ticking = false;

        });

        ticking = true;
    }

});