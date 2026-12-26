// 4. Automatic Slideshow (Tour Gallery)
let slideIndex = 0;
showSlides();

function showSlides() {
    let i;
    const slides = document.getElementsByClassName("mySlides");
    const dots = document.getElementsByClassName("dot");

    if (slides.length === 0) return;

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }

    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active-dot", "");
    }

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active-dot";
    setTimeout(showSlides, 3500); // Slaid bergerak automatik setiap 3.5 saat
}

// 6. Progress Bar Animation
function animateProgress() {
    const bars = document.querySelectorAll(".progress-bar");
    bars.forEach(bar => {
        bar.style.width = "0%"; // Reset dulu
        setTimeout(() => {
            const targetWidth = bar.getAttribute("data-width");
            bar.style.width = targetWidth;
        }, 100);
    });
}

// Jalankan animasi secara automatik sebaik sahaja halaman siap dimuat
window.addEventListener("DOMContentLoaded", () => {
    setTimeout(animateProgress, 500);
});

// 7. Collapsible Section (FAQ Accordion)
const collapsibles = document.getElementsByClassName("collapsible");

for (let i = 0; i < collapsibles.length; i++) {
    collapsibles[i].addEventListener("click", function () {
        this.classList.toggle("active");
        const content = this.nextElementSibling;
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
}