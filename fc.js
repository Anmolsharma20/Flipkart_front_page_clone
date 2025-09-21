document.addEventListener("DOMContentLoaded", () => {
    // --- Dummy Links Alert ---
    const dummyLinks = document.querySelectorAll(".dummy-link");
    dummyLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            alert(`${link.textContent.trim()} page is a dummy button and not accessible.`);
        });
    });

    // --- Search Functionality ---
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', () => {
            const query = searchInput.value.toLowerCase();
            const cards = document.querySelectorAll('.card-item');
            cards.forEach(card => {
                const text = card.innerText.toLowerCase();
                card.style.display = text.includes(query) ? "inline-block" : "none";
            });
        });
    }

    // --- Slider Functionality ---
    let currentIndex = 0;
    const slides = document.querySelector(".slides");
    const slideElements = document.querySelectorAll(".slide");
    const totalSlides = slideElements.length;

    // Pagination dots (optional)
    const dotsContainer = document.querySelector(".slider-pagination");
    let dots = [];
    if (dotsContainer) {
        dots = Array.from(dotsContainer.querySelectorAll(".dot"));
    }

    function showSlide(index) {
        if (index >= totalSlides) currentIndex = 0;
        else if (index < 0) currentIndex = totalSlides - 1;
        else currentIndex = index;

        slides.style.transform = `translateX(${-currentIndex * 100}vw)`;

        // Update dots if exist
        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    // Auto-slide every 5 seconds
    setInterval(() => showSlide(currentIndex + 1), 5000);

    // Arrow buttons
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");
    if (prevBtn) prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

    // --- Card Hover Effect ---
    const cardItems = document.querySelectorAll(".card-item");
    cardItems.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.transform = "scale(1.05)";
            card.style.transition = "transform 0.3s ease";
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform = "scale(1)";
        });
    });
});
