const gallery = document.getElementById("gallery");

// ✨ YOUR CUSTOM CAPTIONS (edit these)
const captions = [
    "Mom And Me at grandmas",
    "Mom and Family at a drag show",
    "Mom and Family at a drag show just differnt",
    "Mom on the back step",
    "Mom playing video games",
    "Mom and Sy in the movie",
    "Mom when she was teaching",
    "Mom and Dad at Breakfest",
    "Chrismas",
    "Us making Mom look like a cheerleader",
    "Mom and Dad trying to avoid picture",
    "Dead South concert",
    "Me telling her she has no eyebrows",
    "Us at a escape game",
    "Mom geting her angry cloud",
    "Us three at the weezer concert",
    "Mom feeding the dog human food",
    "Me and Mom at the ZZ Top concert",
    "Mom on vacation",
    "Vaction",
    "Mom first thing in the moring on Vaction",
    "Rare picture of mom and dad",
    "Just mom",
    "Mom and sy when we got Jack",
    "Mom again",
    "Mom in her nice hat",
    "Mom with fancy hair",
    "Another rare photo of mom and dad",
    "Me and mom at the Panic at the Disco concert",
    "Mom in another nice hat",
    "Mom at the water edge",
    "Mom and Sy",
    "Mom in a car with nice hair",
    "Mom and sy being weird with filters",
    "Mom with nice hair again",
    "and again",
    "Mom and Sean when he was a baby",
    "Mom Sy and grandma somewhere",
    "Holly and Holly at a bar",
    "Holly and Holly at the bar but different",
    "Mom camping in Yellowstone first thing in the moring",
    "Sy getting sworn in",
    "Mom and copper",
    "Mom with mostly gray hair",
    "Beter picture of mom and sy and jack",
    "Mom with face paint",
    "Mom on sy high school graduation",
    "Mom, Sy, grandma, grandpa high school graduation",
    "Mom, Sy and Dad high school graduation",
    "Mom and Dad at West high",
    "Us at Lagoon",
    "Yellostone",
    "Mom a cub fan",
    "Mom in my plague doctor mask",
    "Mom letting practice makeup (bad idea i suck at it on others)",
    "Mom walking in",
    "Mom walking in with an outfit i set up",
    "better picture of said outfit",
    "Mom with a furry",
    "Another furry",
    "Me laying down taking a picture",
    "Her looking at me finally",
    "Grandmas house",
    "Bleached hair",
    "Weezer concert",
    "Also Weezer concert were we put alot of light stick in her hair",
    "wezeer concert we go to alot of concerts",
    "Her favoirt picture from when she was a kid",
    "Her first big cotton candy from the asian market",
    "cotton candy she showing off",
    "Her and her mother during faimly pictures",
    "Me and Mom at drag bingo",
    "Mom poop hat",
    "Better picture of her poop hat",
    "Mom, Me , Lyn and Lori at high tea",
    "Mom at the chrismast festivel in her new hat",
    "Ann card for you that goes with the rest of her message"
];

// TOTAL IMAGES
const totalImages = 77;

// BUILD GALLERY
for (let i = 1; i <= totalImages; i++) {
    const item = document.createElement("div");
    item.className = "gallery-item";

    const img = document.createElement("img");
    img.src = `images/${i}.jpg`;

    // ✅ caption for both lightbox + fallback
    const text = captions[i - 1] || `Photo ${i}`;
    img.alt = text;

    // ✅ caption under image
    const captionText = document.createElement("p");
    captionText.className = "caption";
    captionText.textContent = text;

    item.appendChild(img);
    item.appendChild(captionText);
    gallery.appendChild(item);
}

// LIGHTBOX
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const caption = document.getElementById("lightbox-caption");

let images = document.querySelectorAll(".gallery-item img");
let currentIndex = 0;

function showImage(index) {
    const img = images[index];
    lightbox.style.display = "block";
    lightboxImg.src = img.src;
    caption.textContent = img.alt;
    currentIndex = index;
}

// CLICK OPEN
images.forEach((img, index) => {
    img.addEventListener("click", () => showImage(index));
});

// CLOSE
document.querySelector(".close").onclick = () => {
    lightbox.style.display = "none";
};

// NEXT
document.querySelector(".next").onclick = () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
};

// PREV
document.querySelector(".prev").onclick = () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
};

// CLICK OUTSIDE
lightbox.onclick = (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
};

// KEYBOARD
document.addEventListener("keydown", (e) => {
    if (lightbox.style.display === "block") {
        if (e.key === "ArrowRight") {
            currentIndex = (currentIndex + 1) % images.length;
            showImage(currentIndex);
        }
        if (e.key === "ArrowLeft") {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            showImage(currentIndex);
        }
        if (e.key === "Escape") {
            lightbox.style.display = "none";
        }
    }
});
