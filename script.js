const pageOrder = ["cover", "details", "venue"];

function openPage(pageId) {
    const pages = document.querySelectorAll(".page");

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Scroll to the top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Mobile swipe gesture support (Swipe Left = Next, Swipe Right = Back)
let touchStartX = 0;

document.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener("touchend", (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const swipeDistance = touchStartX - touchEndX;

    // Ignore small accidental taps
    if (Math.abs(swipeDistance) < 50) return;

    const currentPage = document.querySelector(".page.active");
    if (!currentPage) return;

    const currentIndex = pageOrder.indexOf(currentPage.id);

    if (swipeDistance > 0 && currentIndex < pageOrder.length - 1) {
        // Swiped left -> Go to next page
        openPage(pageOrder[currentIndex + 1]);
    } else if (swipeDistance < 0 && currentIndex > 0) {
        // Swiped right -> Go to previous page
        openPage(pageOrder[currentIndex - 1]);
    }
}, { passive: true });
