const texts = [
    "Welcome to Iqra School",
    "Excellence in Education",
    "Your Future Starts Here"
];

let i = 0;

setInterval(() => {
    document.querySelector(".animated-text").textContent = texts[i];
    i = (i + 1) % texts.length;
}, 3000);
const typingTexts = [
    "Excellence in Education",
    "Modern Learning Environment",
    "Building Future Leaders"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type() {
    if (count === typingTexts.length) {
        count = 0;
    }

    currentText = typingTexts[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".typing-text").textContent = letter;

    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 1000);
    } else {
        setTimeout(type, 100);
    }
}

type();
document.addEventListener("DOMContentLoaded", () => {

    const videos = document.querySelectorAll(".bg-video");
    const titles = [
        "Welcome to Iqra Portal",
        "Qualified teachers",
        "Future-Ready Learning"
    ];

    const descs = [
        "Education for Success",
        "Smart & Digital Learning Environment",
        "Building Leaders of Tomorrow"
    ];

    const titleEl = document.getElementById("videoTitle");
    const descEl = document.getElementById("videoDesc");

    let index = 0;

    function changeScene() {

        const current = videos[index];
        const nextIndex = (index + 1) % videos.length;
        const next = videos[nextIndex];

        // fade transition
        next.classList.add("active");

        setTimeout(() => {
            current.classList.remove("active");
        }, 1500);

        // TEXT CHANGE
        titleEl.style.opacity = 0;
        descEl.style.opacity = 0;

        setTimeout(() => {
            titleEl.textContent = titles[nextIndex];
            descEl.textContent = descs[nextIndex];

            titleEl.style.opacity = 1;
            descEl.style.opacity = 1;
        }, 800);

        index = nextIndex;
    }

    // start videos
    videos.forEach(v => v.play().catch(() => {}));
    videos[0].classList.add("active");

    setInterval(changeScene, 6000);
});