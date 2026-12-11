
// =====================================
// 1. GALLERY IMAGE DATA
// =====================================

const images = [
    {
        title: "Mountain Landscape",
        category: "nature",
        src: "images/nature-1.jpg"
    },
    {
        title: "Forest Adventure",
        category: "nature",
        src: "images/nature-2.jpg"
    },
    {
        title: "Ocean Waves",
        category: "nature",
        src: "images/nature-3.jpg"
    },
    {
        title: "Beautiful Lake",
        category: "nature",
        src: "images/nature-4.jpg"
    },
    {
        title: "Creative Workspace",
        category: "technology",
        src: "images/technology-1.jpg"
    },
    {
        title: "Computer Technology",
        category: "technology",
        src: "images/technology-2.jpg"
    },
    {
        title: "Team Collaboration",
        category: "technology",
        src: "images/technology-3.jpg"
    },
    {
        title: "Modern Architecture",
        category: "architecture",
        src: "images/architecture-1.jpg"
    },
    {
        title: "Urban Building",
        category: "architecture",
        src: "images/architecture-2.jpg"
    },
    {
        title: "Contemporary Design",
        category: "architecture",
        src: "images/architecture-3.jpg"
    },
    {
        title: "Modern Office",
        category: "lifestyle",
        src: "images/lifestyle-1.jpg"
    },
    {
        title: "Shopping Lifestyle",
        category: "lifestyle",
        src: "images/lifestyle-2.jpg"
    }
];

// =====================================
// 2. SELECT HTML ELEMENTS
// =====================================

const galleryGrid = document.getElementById("galleryGrid");
const imageSearch = document.getElementById("imageSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const imageCount = document.getElementById("imageCount");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");

const closeLightbox = document.getElementById("closeLightbox");
const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");

// =====================================
// 3. GALLERY STATE
// =====================================

let activeCategory = "all";
let currentImages = [];
let currentIndex = 0;

// =====================================
// 4. DISPLAY GALLERY IMAGES
// =====================================

function displayImages() {
    const searchTerm = imageSearch.value.toLowerCase().trim();

    currentImages = images.filter(image => {
        const matchesCategory =
            activeCategory === "all" ||
            image.category === activeCategory;

        const matchesSearch =
            image.title.toLowerCase().includes(searchTerm) ||
            image.category.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    galleryGrid.innerHTML = "";

    imageCount.textContent =
        `${currentImages.length} ${currentImages.length === 1 ? "image" : "images"} found`;

    if (currentImages.length === 0) {
        galleryGrid.innerHTML = `
            <p class="no-results">
                No images found. Try another search.
            </p>
        `;
        return;
    }

    currentImages.forEach((image, index) => {
        const galleryItem = document.createElement("div");

        galleryItem.className = "gallery-item";

        galleryItem.innerHTML = `
            <img
                src="${image.src}"
                alt="${image.title}"
                loading="lazy"
            >

            <div class="gallery-overlay">
                <h3>${image.title}</h3>
                <p>${image.category}</p>
            </div>
        `;

        galleryItem.addEventListener("click", () => {
            openLightbox(index);
        });

        const img = galleryItem.querySelector("img");

        img.addEventListener("error", () => {
            img.alt = "Image could not be loaded";
            img.style.opacity = "0.25";
        });

        galleryGrid.appendChild(galleryItem);
    });
}

// =====================================
// 5. CATEGORY FILTER
// =====================================

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeCategory = button.dataset.filter;

        displayImages();
    });
});

// =====================================
// 6. SEARCH FUNCTION
// =====================================

imageSearch.addEventListener("input", displayImages);

// =====================================
// 7. OPEN LIGHTBOX
// =====================================

function openLightbox(index) {
    currentIndex = index;

    updateLightbox();

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

// =====================================
// 8. UPDATE LIGHTBOX CONTENT
// =====================================

function updateLightbox() {
    const image = currentImages[currentIndex];

    if (!image) return;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.title;

    lightboxTitle.textContent = image.title;

    lightboxCategory.textContent = image.category;
}

// =====================================
// 9. CLOSE LIGHTBOX
// =====================================

function closeGalleryLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

closeLightbox.addEventListener("click", closeGalleryLightbox);

// =====================================
// 10. NEXT IMAGE
// =====================================

function showNextImage() {
    if (currentImages.length === 0) return;

    currentIndex =
        (currentIndex + 1) % currentImages.length;

    updateLightbox();
}

nextImage.addEventListener("click", showNextImage);

// =====================================
// 11. PREVIOUS IMAGE
// =====================================

function showPreviousImage() {
    if (currentImages.length === 0) return;

    currentIndex =
        (currentIndex - 1 + currentImages.length) %
        currentImages.length;

    updateLightbox();
}

prevImage.addEventListener("click", showPreviousImage);

// =====================================
// 12. KEYBOARD NAVIGATION
// =====================================

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeGalleryLightbox();
    }

    if (event.key === "ArrowRight") {
        showNextImage();
    }

    if (event.key === "ArrowLeft") {
        showPreviousImage();
    }
});

// =====================================
// 13. CLOSE WHEN BACKGROUND IS CLICKED
// =====================================

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeGalleryLightbox();
    }
});

// =====================================
// 14. SWIPE NAVIGATION ON MOBILE
// =====================================

let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
});

lightbox.addEventListener("touchend", event => {
    touchEndX = event.changedTouches[0].screenX;

    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) < 50) return;

    if (difference > 0) {
        showNextImage();
    } else {
        showPreviousImage();
    }
});

// =====================================
// 15. INITIALIZE GALLERY
// =====================================

displayImages();
