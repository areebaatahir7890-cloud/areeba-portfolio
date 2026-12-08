/* ========================================
   MOBILE MENU
======================================== */

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-menu a");


menuToggle.addEventListener("click", () => {

    menuToggle.classList.toggle("active");

    mobileMenu.classList.toggle("active");

});


/* CLOSE MENU WHEN LINK IS CLICKED */

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        menuToggle.classList.remove("active");

        mobileMenu.classList.remove("active");

    });

});

/* ========================================
   SCROLL REVEAL
======================================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


revealElements.forEach((element) => {
    revealObserver.observe(element);
});
/* ========================================
   ARTWORK LIGHTBOX
======================================== */

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxMedium = document.querySelector("#lightbox-medium");
const lightboxNumber = document.querySelector("#lightbox-number");

const lightboxClose = document.querySelector(".lightbox-close");
const lightboxPrev = document.querySelector(".lightbox-prev");
const lightboxNext = document.querySelector(".lightbox-next");

let currentArtwork = 0;


/* OPEN LIGHTBOX */

galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        currentArtwork = index;

        showArtwork(currentArtwork);

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/* SHOW ARTWORK */

function showArtwork(index) {

    const item = galleryItems[index];

    const image = item.querySelector("img");

    const title = item.dataset.title;

    const medium = item.dataset.medium;

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;

    lightboxTitle.textContent = title;

    lightboxMedium.textContent = medium;

    lightboxNumber.textContent =
        `${String(index + 1).padStart(2, "0")} / ${String(galleryItems.length).padStart(2, "0")}`;

}


/* CLOSE LIGHTBOX */

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}

lightboxClose.addEventListener("click", closeLightbox);


/* PREVIOUS */

lightboxPrev.addEventListener("click", () => {

    currentArtwork--;

    if (currentArtwork < 0) {
        currentArtwork = galleryItems.length - 1;
    }

    showArtwork(currentArtwork);

});


/* NEXT */

lightboxNext.addEventListener("click", () => {

    currentArtwork++;

    if (currentArtwork >= galleryItems.length) {
        currentArtwork = 0;
    }

    showArtwork(currentArtwork);

});


/* CLOSE WHEN CLICKING BACKGROUND */

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


/* KEYBOARD CONTROLS */

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowLeft") {
        lightboxPrev.click();
    }

    if (event.key === "ArrowRight") {
        lightboxNext.click();
    }

});
const loadMoreBtn = document.querySelector("#loadMoreBtn");
const extraArtworks = document.querySelectorAll(".extra-artwork");

let artworksExpanded = false;

loadMoreBtn.addEventListener("click", () => {

    if (!artworksExpanded) {

        // Show extra artworks
        extraArtworks.forEach((artwork) => {
            artwork.classList.add("show-artwork");
        });

        loadMoreBtn.innerHTML = `
            VIEW LESS
            <span>↑</span>
        `;

        artworksExpanded = true;

    } else {

        // Hide extra artworks
        extraArtworks.forEach((artwork) => {
            artwork.classList.remove("show-artwork");
        });

        loadMoreBtn.innerHTML = `
            LOAD MORE ARTWORKS
            <span>↓</span>
        `;

        artworksExpanded = false;

    }

});

// FORMSPREE AJAX SUBMISSION

const commissionForm = document.querySelector(".commission-form");

if (commissionForm) {

    const formStatus = commissionForm.querySelector(".form-status");
    const submitButton = commissionForm.querySelector('button[type="submit"]');

    commissionForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const originalText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "SENDING...";
        formStatus.textContent = "Sending your request...";

        try {

            const response = await fetch(commissionForm.action, {
                method: "POST",
                body: new FormData(commissionForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                formStatus.textContent =
                    "Thank you! Your request has been sent successfully. Areeba will contact you soon.";

                commissionForm.reset();

            } else {

                formStatus.textContent =
                    "Something went wrong. Please try again.";

            }

        } catch (error) {

            formStatus.textContent =
                "Unable to send your request. Please check your connection and try again.";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = originalText;

        }

    });
}