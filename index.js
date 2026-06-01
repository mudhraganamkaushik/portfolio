document.addEventListener("DOMContentLoaded", () => {

    // --- MOBILE MENU FUNCTIONALITY ---
    const hamburger = document.getElementById("hamburgerMenu");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-item");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            hamburger.classList.toggle("open");
            
            // Hamburger layout animation toggle
            const bars = hamburger.querySelectorAll(".bar");
            if(hamburger.classList.contains("open")) {
                bars[0].style.transform = "rotate(45deg) translate(6px, 6px)";
                bars[1].style.opacity = "0";
                bars[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
            } else {
                bars[0].style.transform = "none";
                bars[1].style.opacity = "1";
                bars[2].style.transform = "none";
            }
        });

        // Close menu upon item selections
        navItems.forEach(item => {
            item.addEventListener("click", () => {
                navLinks.classList.remove("active");
                hamburger.classList.remove("open");
                const bars = hamburger.querySelectorAll(".bar");
                bars[0].style.transform = "none";
                bars[1].style.opacity = "1";
                bars[2].style.transform = "none";
            });
        });
    }

    // --- ACTIVE NAVIGATION ACCENT STATE ON SCROLL ---
    const sections = document.querySelectorAll("section, main > section");
    
    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        const scrollPosition = window.scrollY + 120; // Anchor offset calculation

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navItems.forEach(item => {
            item.classList.remove("active");
            if (item.getAttribute("href") === `#${currentSectionId}`) {
                item.classList.add("active");
            }
        });
    });

    // --- TESTIMONIAL CAROUSEL CONTROLLER ---
    const track = document.getElementById("carouselTrack");
    const slides = Array.from(document.querySelectorAll(".testimonial-slide"));
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");
    const indicatorsContainer = document.getElementById("carouselIndicators");

    let currentSlideIndex = 0;

    if (track && slides.length > 0) {
        // Automatically generate modern dash bar indicators
        slides.forEach((_, idx) => {
            const indicator = document.createElement("div");
            indicator.classList.add("indicator");
            if (idx === 0) indicator.classList.add("active");
            indicator.addEventListener("click", () => moveToSlide(idx));
            indicatorsContainer.appendChild(indicator);
        });

        const indicators = Array.from(indicatorsContainer.querySelectorAll(".indicator"));

        const updateCarouselState = () => {
            track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
            
            // Handle indicators active status classes
            indicators.forEach((ind, idx) => {
                ind.classList.toggle("active", idx === currentSlideIndex);
            });
        };

        const moveToSlide = (index) => {
            currentSlideIndex = index;
            updateCarouselState();
        };

        nextBtn.addEventListener("click", () => {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            updateCarouselState();
        });

        prevBtn.addEventListener("click", () => {
            currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
            updateCarouselState();
        });

        // Optional: Auto-rotation for the peer reviews metrics matrix
        let autoPlayTimer = setInterval(() => {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            updateCarouselState();
        }, 7000);

        // Pause rotation loop if user starts interacting manually
        [nextBtn, prevBtn, indicatorsContainer].forEach(element => {
            element.addEventListener("mouseenter", () => clearInterval(autoPlayTimer));
        });
    }
});