let currentSlide = 0;
const images = [
    "photo-1.png",
    "photo-2.png",
    "photo-3.png",
    "photo-4.png",
    "photo-5.png",
    "photo-6.png",
    "photo-7.png"
];

function updateImage() {
    document.getElementById("mainImage").src = images[currentSlide];

    // update which thumbnail is highlighted
    document.querySelectorAll(".thumb").forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentSlide);
    });
}

// next button
document.getElementById("nextBtn").addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % images.length;
    updateImage();
});

// previous button
document.getElementById("prevBtn").addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + images.length) % images.length;
    updateImage();
});

// clicking a thumbnail jumps straight to that slide
document.querySelectorAll(".thumb").forEach((thumb) => {
    thumb.addEventListener("click", () => {
        currentSlide = parseInt(thumb.dataset.index, 10);
        updateImage();
    });
});

// set initial active thumbnail on load
updateImage();