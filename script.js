

function toggleMenu() {
    let menu = document.getElementById("navLinks");

    menu.classList.toggle("active");
}


let navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {
    item.addEventListener("click", function() {
        document.getElementById("navLinks").classList.remove("active");
    });
});




function showInfo(title, message) {

    document.getElementById("popupTitle").innerText = title;

    document.getElementById("popupText").innerText = message;

    document.getElementById("infoPopup").style.display = "flex";
}

function closePopup() {

    document.getElementById("infoPopup").style.display = "none";
}


function getCropAdvice() {

    let crop = document.getElementById("cropSelect").value;

    let result = document.getElementById("aiResult");

    if (crop === "") {
        alert("Please select a crop first!");
        return;
    }

    let advice = "";

    if (crop === "Wheat") {
        advice = "Wheat is a Rabi crop. Check soil condition, local weather and irrigation requirements.";
    }

    else if (crop === "Rice") {
        advice = "Rice is an important food crop. Consider suitable varieties, soil condition and water availability.";
    }

    else if (crop === "Maize") {
        advice = "Maize is a versatile cereal crop. Suitable climate, soil and nutrient management are important.";
    }

    result.innerHTML = "<h3>" + crop + " Information</h3><p>" + advice + "</p>";

    result.style.display = "block";
}


let questions = document.querySelectorAll(".faq-question");

questions.forEach(function(question) {

    question.addEventListener("click", function() {

        let currentItem = question.parentElement;

        currentItem.classList.toggle("active");

        let icon = question.querySelector("span");

        if (currentItem.classList.contains("active")) {
            icon.innerText = "−";
        }

        else {
            icon.innerText = "+";
        }

    });

});


let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    alert("Thank you " + name + "! Your message has been received in this demo.");

    contactForm.reset();

});

// SCROLL REVEAL ANIMATION

let revealElements = document.querySelectorAll(
    ".section-title, .card, .about-image, .about-content, .join-section, .ai-content, .faq-item, .contact-form"
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
});

let observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(function(element) {
    observer.observe(element);
});

/* DASHBOARD COUNTER ANIMATION */

let counters = document.querySelectorAll(".counter");

let counterObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            let counter = entry.target;
            let target = Number(counter.getAttribute("data-target"));
            let current = 0;

            let speed = Math.max(1, Math.ceil(target / 60));

            let timer = setInterval(function() {

                current += speed;

                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }

                counter.innerText = current;

            }, 25);

            counterObserver.unobserve(counter);
        }

    });

}, {
    threshold: 0.5
});

counters.forEach(function(counter) {
    counterObserver.observe(counter);
});


/* DASHBOARD PROGRESS ANIMATION */

let dashboard = document.querySelector(".dashboard");

let dashboardObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            let progress = document.querySelectorAll(".progress-fill");

            progress.forEach(function(bar) {

                if (bar.classList.contains("nitrogen")) {
                    bar.style.width = "70%";
                }

                else if (bar.classList.contains("phosphorus")) {
                    bar.style.width = "60%";
                }

                else if (bar.classList.contains("potassium")) {
                    bar.style.width = "85%";
                }

                else if (bar.classList.contains("growth-one")) {
                    bar.style.width = "85%";
                }

                else if (bar.classList.contains("growth-two")) {
                    bar.style.width = "65%";
                }

                else if (bar.classList.contains("growth-three")) {
                    bar.style.width = "75%";
                }

            });

            dashboardObserver.unobserve(dashboard);
        }

    });

}, {
    threshold: 0.2
});

if (dashboard) {
    dashboardObserver.observe(dashboard);
}

/* SEASONAL FARMING PLANNER */

let seasonData = {

    kharif: {
        title: "Kharif Season",
        description: "Generally grown during the monsoon season. Suitable crops depend on local rainfall, soil and climate.",
        crops: [
            ["🌾", "Rice"],
            ["🌽", "Maize"],
            ["🥜", "Groundnut"],
            ["🌿", "Soybean"]
        ]
    },

    rabi: {
        title: "Rabi Season",
        description: "Generally grown during the winter season. Crop selection depends on local temperature and water availability.",
        crops: [
            ["🌾", "Wheat"],
            ["🫘", "Gram"],
            ["🌼", "Mustard"],
            ["🟢", "Peas"]
        ]
    },

    zaid: {
        title: "Zaid Season",
        description: "Generally grown during the summer period between Rabi and Kharif seasons, with suitable irrigation.",
        crops: [
            ["🍉", "Watermelon"],
            ["🥒", "Cucumber"],
            ["🍈", "Muskmelon"],
            ["🥬", "Vegetables"]
        ]
    }

};

let seasonButtons = document.querySelectorAll(".season-btn");

seasonButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let selectedSeason = button.getAttribute("data-season");

        let data = seasonData[selectedSeason];

        seasonButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        document.getElementById("seasonDescription").innerHTML =
            "<h3>" + data.title + "</h3><p>" +
            data.description + "</p>";

        let cropHTML = "";

        data.crops.forEach(function(crop) {

            cropHTML += `
                <div class="mini-crop">
                    <span>${crop[0]}</span>
                    <h3>${crop[1]}</h3>
                    <p>${data.title} Crop</p>
                </div>
            `;

        });

        let cropContainer = document.getElementById("seasonCrops");

        cropContainer.innerHTML = cropHTML;

        cropContainer.querySelectorAll(".mini-crop").forEach(function(card, index) {
            card.style.animationDelay = (index * 0.1) + "s";
        });

    });

});

/* CROP EXPLORER SEARCH AND FILTER */

let cropSearch = document.getElementById("cropSearch");

let filterButtons = document.querySelectorAll(".filter-btn");

let explorerCards = document.querySelectorAll(".explorer-card");

let noCropFound = document.getElementById("noCropFound");

let selectedFilter = "all";


function filterCrops() {

    let searchValue = cropSearch.value.toLowerCase();

    let visibleCount = 0;

    explorerCards.forEach(function(card) {

        let cropName = card.getAttribute("data-name");

        let cropSeason = card.getAttribute("data-season");

        let matchesSearch = cropName.includes(searchValue);

        let matchesFilter =
            selectedFilter === "all" ||
            cropSeason === selectedFilter;

        if (matchesSearch && matchesFilter) {

            card.style.display = "block";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    if (visibleCount === 0) {
        noCropFound.style.display = "block";
    } else {
        noCropFound.style.display = "none";
    }

}


// SEARCH EVENT

cropSearch.addEventListener("input", function() {
    filterCrops();
});


// FILTER BUTTON EVENT

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedFilter = button.getAttribute("data-filter");

        filterCrops();

    });

});


// CROP DETAILS POPUP

let cropModal = document.getElementById("cropModal");

let modalCropTitle = document.getElementById("modalCropTitle");

let modalCropDescription = document.getElementById("modalCropDescription");

let detailButtons = document.querySelectorAll(".details-btn");


detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let title = button.getAttribute("data-title");

        let description = button.getAttribute("data-description");

        modalCropTitle.innerText = title;

        modalCropDescription.innerText = description;

        cropModal.style.display = "flex";

    });

});


// CLOSE POPUP

function closeCropPopup() {
    cropModal.style.display = "none";
}

document.getElementById("closeCropModal").addEventListener(
    "click", closeCropPopup
);

document.getElementById("modalDone").addEventListener(
    "click", closeCropPopup
);

cropModal.addEventListener("click", function(event) {

    if (event.target === cropModal) {
        closeCropPopup();
    }

});

/* INDIA FARMING MAP DATA */

let stateData = {

    up: {
        name: "Uttar Pradesh",
        icon: "🌾",
        description: "Uttar Pradesh is one of India's major agricultural states. Agriculture plays an important role in its economy.",
        crops: ["Wheat", "Rice", "Sugarcane", "Potato", "Pulses"],
        info: "Major agricultural activities include cereal farming, sugarcane cultivation and horticulture."
    },

    punjab: {
        name: "Punjab",
        icon: "🚜",
        description: "Punjab is well known for its agricultural production and wheat-rice farming system.",
        crops: ["Wheat", "Rice", "Maize", "Cotton"],
        info: "Punjab has an important role in India's food grain production."
    },

    haryana: {
        name: "Haryana",
        icon: "🌱",
        description: "Haryana is an important agricultural state with productive farming regions.",
        crops: ["Wheat", "Rice", "Mustard", "Bajra"],
        info: "Wheat, rice and mustard are important crops in different parts of Haryana."
    },

    rajasthan: {
        name: "Rajasthan",
        icon: "🌻",
        description: "Rajasthan has diverse agricultural conditions, including arid and semi-arid regions.",
        crops: ["Bajra", "Mustard", "Wheat", "Gram"],
        info: "Millets and oilseeds are important crops in several regions."
    },

    mp: {
        name: "Madhya Pradesh",
        icon: "🌿",
        description: "Madhya Pradesh is known for its diverse crop production and agricultural activities.",
        crops: ["Soybean", "Wheat", "Gram", "Maize"],
        info: "Soybean is an important crop in the state's agriculture."
    },

    maharashtra: {
        name: "Maharashtra",
        icon: "🍇",
        description: "Maharashtra has a diverse agricultural sector with cereals, cash crops and horticulture.",
        crops: ["Cotton", "Sugarcane", "Soybean", "Jowar", "Grapes"],
        info: "Different regions are known for cotton, sugarcane, fruits and other crops."
    },

    bihar: {
        name: "Bihar",
        icon: "🌾",
        description: "Bihar has fertile agricultural areas supported by river systems.",
        crops: ["Rice", "Wheat", "Maize", "Pulses"],
        info: "Rice, wheat and maize are important crops in the state."
    },

    karnataka: {
        name: "Karnataka",
        icon: "☕",
        description: "Karnataka has varied agricultural regions and diverse cropping patterns.",
        crops: ["Ragi", "Coffee", "Maize", "Sugarcane", "Arecanut"],
        info: "Coffee, millets and other crops are important in different regions."
    }

};


/* SELECT STATE FUNCTION */

function showState(stateKey) {

    let data = stateData[stateKey];

    if (!data) return;

    let cropHTML = "";

    data.crops.forEach(function(crop) {

        cropHTML += `
            <span class="state-crop-item">
                🌱 ${crop}
            </span>
        `;

    });

    let information = document.getElementById("stateInformation");

    information.innerHTML = `

        <div class="state-detail">

            <div class="state-icon">${data.icon}</div>

            <span>STATE AGRICULTURE PROFILE</span>

            <h2>${data.name}</h2>

            <p class="state-description">
                ${data.description}
            </p>

            <h3>Major Crops</h3>

            <div class="state-crop-list">
                ${cropHTML}
            </div>

            <div class="state-extra">
                <b>🌿 Agriculture Insight</b><br>
                ${data.info}
            </div>

        </div>

    `;

    /* ACTIVE STATE BUTTON */

    document.querySelectorAll(".state-btn").forEach(function(button) {

        button.classList.remove("active");

        if (button.getAttribute("data-state") === stateKey) {
            button.classList.add("active");
        }

    });

    /* ACTIVE MAP MARKER */

    document.querySelectorAll(".map-dot").forEach(function(dot) {

        dot.classList.remove("selected");

        if (dot.getAttribute("data-state") === stateKey) {
            dot.classList.add("selected");
        }

    });

}


/* CLICK ON MAP MARKERS */

document.querySelectorAll(".map-dot").forEach(function(dot) {

    dot.addEventListener("click", function() {

        let state = dot.getAttribute("data-state");

        showState(state);

    });

});


/* CLICK ON STATE BUTTONS */

document.querySelectorAll(".state-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        let state = button.getAttribute("data-state");

        showState(state);

    });

});

// ===== KISANRIT FARM ANIMATION CONTROL =====

const farmScene = document.querySelector(".farm-scene");
const farmToggle = document.getElementById("farmToggle");
const farmButtonIcon = document.getElementById("farmButtonIcon");

if (farmScene && farmToggle) {

    let isFarmPaused = false;

    farmToggle.addEventListener("click", function () {

        isFarmPaused = !isFarmPaused;

        if (isFarmPaused) {
            farmScene.classList.add("paused");
            farmButtonIcon.textContent = "▶";
            farmToggle.innerHTML = '<span id="farmButtonIcon">▶</span> Play Animation';
        } else {
            farmScene.classList.remove("paused");
            farmButtonIcon.textContent = "⏸";
            farmToggle.innerHTML = '<span id="farmButtonIcon">⏸</span> Pause Animation';
        }

    });

}

/* ===== KISANRIT INTERACTIVE FARM ===== */

// Farm parallax movement
const interactiveFarm = document.querySelector(".farm-scene");

if (interactiveFarm) {

    interactiveFarm.addEventListener("mousemove", function (event) {

        const rect = interactiveFarm.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const moveX = (x / rect.width - 0.5) * 25;
        const moveY = (y / rect.height - 0.5) * 20;

        interactiveFarm.style.setProperty("--move-x", moveX + "px");
        interactiveFarm.style.setProperty("--move-y", moveY + "px");

        const rotateY = (x / rect.width - 0.5) * 3;
        const rotateX = (0.5 - y / rect.height) * 3;

        interactiveFarm.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    interactiveFarm.addEventListener("mouseleave", function () {

        interactiveFarm.style.setProperty("--move-x", "0px");
        interactiveFarm.style.setProperty("--move-y", "0px");
        interactiveFarm.style.transform = "rotateX(0deg) rotateY(0deg)";

    });

}


// Farm elements ki information
const farmDetails = {

    house: {
        icon: "🏡",
        title: "Farmer's Home",
        text: "Yeh hamare kisan ka ghar hai. Yahin se kheti ki planning aur roz ke kaam shuru hote hain."
    },

    windmill: {
        icon: "🌬️",
        title: "Wind Energy",
        text: "Windmill hawa ki energy ka use karne ka ek example hai. Renewable energy farming ko sustainable bana sakti hai."
    },

    tree: {
        icon: "🌳",
        title: "Green Environment",
        text: "Ped mitti ko bachane, biodiversity badhane aur environment ko healthy rakhne mein madad karte hain."
    },

    crops: {
        icon: "🌾",
        title: "Crop Fields",
        text: "Fasal ki achhi growth ke liye sahi season, paani, mitti aur dekhbhal zaroori hoti hai."
    },

    tractor: {
        icon: "🚜",
        title: "Smart Farming Tractor",
        text: "Tractor kheton ki taiyari, transport aur kai agricultural activities mein kisan ki madad karta hai."
    }

};


// Information panel
const farmInfoBox = document.getElementById("farmInfoBox");
const farmInfoIcon = document.getElementById("farmInfoIcon");
const farmInfoTitle = document.getElementById("farmInfoTitle");
const farmInfoText = document.getElementById("farmInfoText");
const closeFarmInfo = document.getElementById("closeFarmInfo");

if (interactiveFarm && farmInfoBox) {

    interactiveFarm.addEventListener("click", function (event) {

        const selectedElement = event.target.closest("[data-farm]");

        if (!selectedElement) return;

        const selectedType = selectedElement.dataset.farm;
        const details = farmDetails[selectedType];

        if (!details) return;

        farmInfoIcon.textContent = details.icon;
        farmInfoTitle.textContent = details.title;
        farmInfoText.textContent = details.text;

        farmInfoBox.classList.add("show");

    });

}

if (closeFarmInfo && farmInfoBox) {

    closeFarmInfo.addEventListener("click", function () {
        farmInfoBox.classList.remove("show");
    });

}

/* ===== KISANRIT WEATHER SWITCHER ===== */

const weatherButtons = document.querySelectorAll(".weather-btn");
const weatherMessage = document.getElementById("weatherMessage");
const weatherFarm = document.querySelector(".farm-scene");

const weatherData = {
    sunny: {
        message: "☀️ Perfect sunny weather for your farm!"
    },

    cloudy: {
        message: "☁️ Cloudy weather! Keep an eye on your crops."
    },

    rainy: {
        message: "🌧️ Rainy weather! Check water drainage in your fields."
    },

    night: {
        message: "🌙 Good night! Your farm is resting."
    }
};

weatherButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedWeather = button.dataset.weather;

        weatherButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        weatherFarm.classList.remove(
            "weather-sunny",
            "weather-cloudy",
            "weather-rainy",
            "weather-night"
        );

        weatherFarm.classList.add("weather-" + selectedWeather);

        weatherMessage.textContent =
            weatherData[selectedWeather].message;

    });

});

/* ===== FARM RAIN, STARS AND LIGHTNING ===== */

const rainContainer = document.getElementById("farmRain");
const starsContainer = document.getElementById("farmStars");
const lightning = document.getElementById("farmLightning");

const farmWeatherScene = document.querySelector(".farm-scene");


// Create rain drops
if (rainContainer) {

    for (let i = 0; i < 100; i++) {

        const drop = document.createElement("span");

        drop.className = "rain-drop";

        drop.style.left = Math.random() * 100 + "%";

        drop.style.animationDuration =
            (0.5 + Math.random() * 0.8) + "s";

        drop.style.animationDelay =
            Math.random() * 2 + "s";

        rainContainer.appendChild(drop);
    }
}


// Create night stars
if (starsContainer) {

    for (let i = 0; i < 45; i++) {

        const star = document.createElement("span");

        star.className = "farm-star";
        star.textContent = "✦";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 42 + "%";

        star.style.animationDelay =
            Math.random() * 2 + "s";

        starsContainer.appendChild(star);
    }
}


// Lightning effect
let lightningInterval = null;

function startLightning() {

    if (lightningInterval) return;

    lightningInterval = setInterval(function() {

        if (
            farmWeatherScene &&
            farmWeatherScene.classList.contains("weather-rainy")
        ) {

            lightning.classList.remove("flash");

            void lightning.offsetWidth;

            lightning.classList.add("flash");
        }

    }, 5000);

}

function stopLightning() {

    clearInterval(lightningInterval);
    lightningInterval = null;

    if (lightning) {
        lightning.classList.remove("flash");
    }

}


// Watch weather changes
if (farmWeatherScene) {

    const weatherObserver = new MutationObserver(function() {

        if (farmWeatherScene.classList.contains("weather-rainy")) {
            startLightning();
        } else {
            stopLightning();
        }

    });

    weatherObserver.observe(farmWeatherScene, {
        attributes: true,
        attributeFilter: ["class"]
    });

}

/* ===== KISANRIT CROP GROWTH JOURNEY ===== */

const growthSlider = document.getElementById("growthSlider");
const growthPlant = document.getElementById("growthPlant");

const growthTitle = document.getElementById("growthTitle");
const growthDescription = document.getElementById("growthDescription");
const growthNumber = document.getElementById("growthNumber");
const growthDay = document.getElementById("growthDay");
const growthProgress = document.getElementById("growthProgress");

const growthPrevious = document.getElementById("growthPrevious");
const growthNext = document.getElementById("growthNext");

const growthStages = [
    {
        title: "Seed Stage",
        description: "A healthy wheat seed is selected and planted in prepared soil.",
        day: "Day 1"
    },
    {
        title: "Germination Stage",
        description: "The seed absorbs water and a small shoot starts emerging.",
        day: "Day 5"
    },
    {
        title: "Seedling Stage",
        description: "The young wheat plant develops its stem and first leaves.",
        day: "Day 15"
    },
    {
        title: "Flowering Stage",
        description: "The crop develops its flowering and grain formation structures.",
        day: "Day 60"
    },
    {
        title: "Harvest Stage",
        description: "The crop reaches maturity and becomes ready for harvesting.",
        day: "Day 120"
    }
];

function updateGrowthStage(stage) {

    const data = growthStages[stage];

    growthSlider.value = stage;

    growthPlant.className = "growth-stage stage-" + stage;

    growthTitle.textContent = data.title;
    growthDescription.textContent = data.description;
    growthDay.textContent = data.day;

    growthNumber.textContent = "STAGE " + (stage + 1) + " / 5";

    growthProgress.style.width = (stage / 4 * 100) + "%";

    growthPrevious.disabled = stage === 0;
    growthNext.disabled = stage === 4;

}

if (
    growthSlider &&
    growthPlant &&
    growthPrevious &&
    growthNext
) {

    growthSlider.addEventListener("input", function() {
        updateGrowthStage(Number(growthSlider.value));
    });

    growthNext.addEventListener("click", function() {

        let currentStage = Number(growthSlider.value);

        if (currentStage < 4) {
            updateGrowthStage(currentStage + 1);
        }

    });

    growthPrevious.addEventListener("click", function() {

        let currentStage = Number(growthSlider.value);

        if (currentStage > 0) {
            updateGrowthStage(currentStage - 1);
        }

    });

    updateGrowthStage(0);

}

/* ===== KISANRIT MARKETPLACE JAVASCRIPT ===== */

const marketCards = document.querySelectorAll(".market-card");
const marketFilters = document.querySelectorAll(".market-filter");
const productSearch = document.getElementById("productSearch");
const searchProduct = document.getElementById("searchProduct");
const noProducts = document.getElementById("noProducts");


// Search and category filter
function filterProducts() {

    const searchValue = productSearch.value.toLowerCase().trim();

    const activeFilter = document.querySelector(
        ".market-filter.active"
    );

    const selectedCategory = activeFilter.dataset.category;

    let visibleCount = 0;

    marketCards.forEach(function(card) {

        const category = card.dataset.category;
        const name = card.dataset.name;

        const categoryMatch =
            selectedCategory === "all" ||
            selectedCategory === category;

        const searchMatch = name.includes(searchValue);

        if (categoryMatch && searchMatch) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    noProducts.hidden = visibleCount !== 0;

}


// Category buttons
marketFilters.forEach(function(button) {

    button.addEventListener("click", function() {

        marketFilters.forEach(function(filter) {
            filter.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();

    });

});


// Search button and typing
searchProduct.addEventListener("click", filterProducts);

productSearch.addEventListener("input", filterProducts);


// Cart
let cart = [];

const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function updateCart() {

    let totalItems = 0;
    let totalAmount = 0;

    cart.forEach(function(item) {
        totalItems += item.quantity;
        totalAmount += item.price * item.quantity;
    });

    cartCount.textContent = totalItems;
    cartTotal.textContent = "₹" + totalAmount;

}


// Add to cart
document.querySelectorAll(".add-cart").forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(function(item) {
            return item.name === name;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        button.textContent = "✓ Added";

        setTimeout(function() {
            button.textContent = "+ Add";
        }, 900);

    });

});


// Clear cart
document.getElementById("clearCart").addEventListener("click", function() {

    cart = [];

    updateCart();

});


// Wishlist
document.querySelectorAll(".wishlist-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        button.classList.toggle("liked");

        if (button.classList.contains("liked")) {
            button.textContent = "♥ Added to Wishlist";
        } else {
            button.textContent = "♡ Add to Wishlist";
        }

    });

});
// Dark Mode Toggle

var themeToggle = document.getElementById("themeToggle");

// Previous theme check
if (localStorage.getItem("websiteTheme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.innerHTML = "☀️ Light Mode";
}

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.innerHTML = "☀️ Light Mode";
        localStorage.setItem("websiteTheme", "dark");
    } else {
        themeToggle.innerHTML = "🌙 Dark Mode";
        localStorage.setItem("websiteTheme", "light");
    }

});