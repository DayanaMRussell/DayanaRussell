/* =========================================
   DAYANA RUSSELL
   IT PORTFOLIO JAVASCRIPT
========================================= */


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const menuOpen =
            navLinks.classList.toggle("active");


        menuToggle.setAttribute(
            "aria-expanded",
            menuOpen
        );


        menuToggle.textContent =
            menuOpen ? "✕" : "☰";

    });


    /* Close menu after clicking a link */

    const links =
        navLinks.querySelectorAll("a");


    links.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove(
                "active"
            );

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.textContent =
                "☰";

        });

    });

}


/* =========================================
   CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener("click", (event) => {

    if (!menuToggle || !navLinks) {
        return;
    }


    const clickedMenu =
        menuToggle.contains(event.target);

    const clickedNavigation =
        navLinks.contains(event.target);


    if (
        !clickedMenu &&
        !clickedNavigation
    ) {

        navLinks.classList.remove(
            "active"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.textContent =
            "☰";
    }

});


/* =========================================
   BACK TO TOP
========================================= */

const backToTop =
    document.getElementById(
        "backToTop"
    );


if (backToTop) {

    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 450) {

                backToTop.classList.add(
                    "visible"
                );

            } else {

                backToTop.classList.remove(
                    "visible"
                );

            }

        }
    );


    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* =========================================
   AUTO COPYRIGHT YEAR
========================================= */

const copyright =
    document.getElementById(
        "copyright"
    );


if (copyright) {

    const year =
        new Date().getFullYear();


    copyright.textContent =
        `© ${year} Dayana Russell`;

}


/* =========================================
   NAVIGATION HIGHLIGHT
========================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );

const navigationLinks =
    document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );


function highlightNavigation() {

    let currentSection = "";


    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 150;


        if (
            window.scrollY >=
            sectionTop
        ) {

            currentSection =
                section.getAttribute(
                    "id"
                );
        }

    });


    navigationLinks.forEach((link) => {

        link.classList.remove(
            "current"
        );


        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add(
                "current"
            );
        }

    });

}


window.addEventListener(
    "scroll",
    highlightNavigation
);


/* Run once when page loads */

highlightNavigation();
