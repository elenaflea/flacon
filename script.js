// Animation scroll
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);


// ===== GALERIE AVEC FLECHES =====

const gallery = document.querySelector(".product-gallery");

if (gallery) {

    const mainImg = gallery.querySelector(".main-image img");
    const thumbs = gallery.querySelectorAll(".thumb");
    const prevBtn = gallery.querySelector(".prev");
    const nextBtn = gallery.querySelector(".next");

    let currentIndex = 0;

    function updateImage(index) {
        mainImg.src = thumbs[index].src;

        thumbs.forEach(t => t.classList.remove("active"));
        thumbs[index].classList.add("active");

        currentIndex = index;
    }

    // Click miniatures
    thumbs.forEach((thumb, index) => {
        thumb.addEventListener("click", () => {
            updateImage(index);
        });
    });

    // Flèche suivante
    nextBtn.addEventListener("click", () => {
        let newIndex = (currentIndex + 1) % thumbs.length;
        updateImage(newIndex);
    });

    // Flèche précédente
    prevBtn.addEventListener("click", () => {
        let newIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
        updateImage(newIndex);
    });
}