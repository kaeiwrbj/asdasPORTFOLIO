let currentSlide = 0;
const images = ["photo(1).jpg", "photo(2).jpg", "photo(3).jpg"];

function updateImage() {
    document.getElementById("slideshow-image").src = images[currentSlide];

    //update which thumbnail is highlighted
    document.querySelectorAll(".thumbnail").forEach((thumbnail, index) => {
        thumbnail.classList.toggle('active', index === currentSlide);
    });
}

//next button
document.getElementById("nextBtn").addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % images.length;
    updateImage();
});

//previous button
document.getElementById("prevBtn").addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + images.length) % images.length;
    updateImage();
});