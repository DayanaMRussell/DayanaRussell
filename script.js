/* ==========================================
   Dayana Russell IT Portfolio
   JavaScript
========================================== */


/* --------------------------
   MOBILE MENU
-------------------------- */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const menuIsOpen =
            navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            menuIsOpen
        );

        menuToggle.textContent =
            menuIsOpen ? "✕" : "☰";
    });


    /* Close menu after selecting a link */

    const navigationLinks =
        navLinks.querySelectorAll("a");

    navigationLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.textContent = "☰";
        });

    });

}


/* --------------------------
   BACK TO TOP BUTTON
-------------------------- */

const backToTop =
    document.getElementById("backToTop");


if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 450) {

            backToTop.classList.add("visible");

        } else {

            backToTop.classList.remove("visible");

        }

    });


    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* --------------------------
   AUTOMATIC COPYRIGHT YEAR
-------------------------- */

const copyright =
    document.getElementById("copyright");


if (copyright) {

    const currentYear =
        new Date().getFullYear();

    copyright.textContent =
        `© ${currentYear} Dayana Russell`;

}
