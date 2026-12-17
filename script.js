// LANGUAGE CHANGE

const languageSelect = document.getElementById("language");

function changeLanguage(language) {
  const elements = document.querySelectorAll("[data-en]");

  elements.forEach(function (element) {
    const translation = element.getAttribute("data-" + language);

    if (translation !== null) {
      element.textContent = translation;
    }
  });

  document.documentElement.lang = language;
}

languageSelect.addEventListener("change", function () {
  changeLanguage(this.value);
});

// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
  navbar.classList.toggle("show");
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#navbar a").forEach(function (link) {
  link.addEventListener("click", function () {
    navbar.classList.remove("show");
  });
});

// PHOTO POPUP GALLERY

const galleryData = {
  "Wedding Decoration": [
    "images/wedding.jpg",
    "images/wedding1.jpg",
    "images/wedding2.jpg",
    "images/wedding3.jpg",
    "images/wedding4.jpg",
    "images/wedding5.jpg"
    ],

  "Stage Decoration": [
    "images/stage.jpg",
    "images/stage1.jpg",
    "images/stage2.jpg",
    "images/stage4.jpg",
    "images/stage5.jpg"
    
  ],

  "Birthday Decoration": [
    "images/birthday.jpg",
    "images/birthday1.jpg",
    "images/birthday2.jpg",
    "images/birthday3.jpg",
    "images/birthday4.jpg",
    "images/birthday5.jpg"
  ],

  "Haldi Decoration": [
    "images/haldi.jpg",
    "images/haldi1.jpg",
    "images/haldi2.jpg",
    "images/haldi3.jpg",
    "images/haldi4.jpg",
    "images/haldi5.jpg",
  ],

  "Mehndi Decoration": [
    "images/mehndi.jpg",
    "images/mehndi1.jpg",
    "images/mehndi2.jpg",
    "images/mehndi3.jpg",
    "images/mehndi4.jpg",
    "images/mehndi5.jpg"
  ],

  "Engagement Decoration": [
    "images/engagement.jpg",
    "images/engagement1.jpg",
    "images/engagement2.jpg",
    "images/engagement3.jpg",
    "images/engagement4.jpg",
    "images/engagement5.jpg"
  ],

  "Home Decoration": [
    "images/home.jpg",
    "images/home1.jpg",
    "images/home2.jpg",
    "images/home3.jpg",
    "images/home4.jpg",
    "images/home5.jpg"
  ],

  "Ganpati Decoration": [
    "images/ganpati.jpg",
    "images/ganpati1.jpg",
    "images/ganpati2.jpg",
    "images/ganpati3.jpg",
    "images/ganpati4.jpg",
    "images/ganpati5.jpg"
  ],

  "Navratri Decoration": [
    "images/navratri.jpg",
    "images/navratri1.jpg",
    "images/navratri2.jpg",
    "images/navratri3.jpg",
    "images/navratri4.jpg",
    "images/navratri5.jpg",
  ]
};

const popup = document.getElementById("photoPopup");
const popupImage = document.getElementById("popupImage");
const popupTitle = document.getElementById("popupTitle");
const popupCount = document.getElementById("popupCount");

let currentPhotos = [];
let currentIndex = 0;

// CHECK WHICH PHOTOS EXIST

function checkPhotos(photoList) {
  return Promise.all(
    photoList.map(function (src) {
      return new Promise(function (resolve) {
        const img = new Image();

        img.onload = function () {
          resolve(src);
        };

        img.onerror = function () {
          resolve(null);
        };

        img.src = src;
      });
    })
  ).then(function (results) {
    return results.filter(Boolean);
  });
}

// SHOW PHOTO

function showPopupPhoto() {
  popupImage.src = currentPhotos[currentIndex];

  popupCount.textContent =
    (currentIndex + 1) + " / " + currentPhotos.length;
}

// OPEN CATEGORY GALLERY

document.querySelectorAll(".gallery-card").forEach(function (card) {
  card.addEventListener("click", async function () {
    const titleElement = card.querySelector("h3");

    const title =
      titleElement.getAttribute("data-en") ||
      titleElement.textContent.trim();

    const firstPhoto = card.querySelector("img").getAttribute("src");

    const photoPaths = galleryData[title] || [firstPhoto];

    const availablePhotos = await checkPhotos(photoPaths);

    currentPhotos = availablePhotos.length
      ? availablePhotos
      : [firstPhoto];

    currentIndex = 0;

    popupTitle.textContent = title;

    showPopupPhoto();

    popup.classList.add("active");
  });
});

// NEXT PHOTO

document.getElementById("popupNext").addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % currentPhotos.length;
  showPopupPhoto();
});

// PREVIOUS PHOTO

document.getElementById("popupPrev").addEventListener("click", function () {
  currentIndex =
    (currentIndex - 1 + currentPhotos.length) % currentPhotos.length;

  showPopupPhoto();
});

// CLOSE POPUP

document.getElementById("popupClose").addEventListener("click", function () {
  popup.classList.remove("active");
});

// CLOSE BY CLICKING OUTSIDE

popup.addEventListener("click", function (event) {
  if (event.target === popup) {
    popup.classList.remove("active");
  }
});

// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    popup.classList.remove("active");
  }
});