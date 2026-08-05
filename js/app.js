document.addEventListener("DOMContentLoaded", function () {
    // 1. Top Image Slider
    const slides = document.querySelectorAll(".slider img");
    if (slides.length > 0) {
        let currentSlide = 0;
        setInterval(() => {
            slides[currentSlide].classList.remove("active");
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add("active");
        }, 4000);
    }

    // 2. Emergency Cards Slider
    const emergencyCards = document.querySelectorAll(".emergency-card");
    if (emergencyCards.length > 0) {
        let currentEmergency = 0;
        setInterval(() => {
            emergencyCards[currentEmergency].classList.remove("active");
            currentEmergency = (currentEmergency + 1) % emergencyCards.length;
            emergencyCards[currentEmergency].classList.add("active");
        }, 5000);
    }

    // 3. Marketplace Live Search Filtering
    const searchInput = document.getElementById("marketSearch");
    const marketGrid = document.getElementById("marketGrid");
    
    if (searchInput && marketGrid) {
        const productCards = marketGrid.querySelectorAll(".product-card");
        
        searchInput.addEventListener("input", function (e) {
            const query = e.target.value.toLowerCase().trim();
            
            productCards.forEach(card => {
                const textData = card.getAttribute("data-name").toLowerCase() + " " + card.innerText.toLowerCase();
                if (textData.includes(query)) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    }
});

