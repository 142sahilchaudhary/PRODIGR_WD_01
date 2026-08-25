/* ==================================================
   GET HTML ELEMENTS
================================================== */

const navbar =
    document.getElementById("navbar");

const navMenu =
    document.getElementById("navMenu");

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.querySelectorAll(".nav-link");

const sections =
    document.querySelectorAll("main section");

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");

const year =
    document.getElementById("year");


/* ==================================================
   NAVBAR SCROLL EFFECT
================================================== */

/*
    When the user scrolls more than 50px,
    the "scrolled" class is added.

    CSS uses this class to change the
    navbar background and appearance.
*/

function updateNavbar() {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }
}


/* Detect scrolling */

window.addEventListener(
    "scroll",
    updateNavbar
);


/* Check position when page loads */

updateNavbar();


/* ==================================================
   MOBILE MENU
================================================== */

/*
    Clicking the hamburger button
    opens/closes the mobile navigation.
*/

menuToggle.addEventListener(
    "click",
    function () {

        navMenu.classList.toggle("open");

        const isOpen =
            navMenu.classList.contains("open");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

    }
);


/* ==================================================
   NAVIGATION LINK CLICK
================================================== */

navLinks.forEach(
    function (link) {

        link.addEventListener(
            "click",
            function () {

                /* Close mobile menu */

                navMenu.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }
        );

    }
);


/* ==================================================
   ACTIVE NAVIGATION SECTION
================================================== */

/*
    IntersectionObserver detects which
    section is currently visible.

    The corresponding navigation link
    gets the "active" class.
*/

const observer =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(
                function (entry) {

                    if (entry.isIntersecting) {

                        /* Remove active from all links */

                        navLinks.forEach(
                            function (link) {

                                link.classList.remove(
                                    "active"
                                );

                            }
                        );


                        /*
                            Find navigation link
                            matching current section.
                        */

                        const activeLink =
                            document.querySelector(
                                `.nav-link[href="#${entry.target.id}"]`
                            );


                        /* Add active class */

                        if (activeLink) {

                            activeLink.classList.add(
                                "active"
                            );

                        }

                    }

                }
            );

        },

        {
            threshold: 0.35
        }

    );


/* Observe every section */

sections.forEach(
    function (section) {

        observer.observe(section);

    }
);


/* ==================================================
   CONTACT FORM
================================================== */

/*
    This is a front-end demo form.
    It doesn't send data to a server.
*/

contactForm.addEventListener(
    "submit",
    function (event) {

        /* Prevent page refresh */

        event.preventDefault();


        /* Get name */

        const name =
            document.getElementById(
                "name"
            ).value.trim();


        /* Display success message */

        formMessage.textContent =
            `Thanks${name ? ", " + name : ""}! Your message has been received.`;


        /* Clear form */

        contactForm.reset();

    }
);


/* ==================================================
   CURRENT YEAR
================================================== */

year.textContent =
    new Date().getFullYear();