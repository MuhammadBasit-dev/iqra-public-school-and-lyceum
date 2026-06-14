
// ================= COMPONENT LOADER =================
function loadComponent(id, file) {
    fetch(file)
        .then(res => res.text())
        .then(data => {
            let el = document.getElementById(id);
            if (el) el.innerHTML = data;

            // ✅ ADD THIS LINE (THIS IS THE FIX)
            updateNavbar();
        })
        .catch(err => console.log("Component load error:", err));
}

document.addEventListener("DOMContentLoaded", () => {
    loadComponent("navbar", "components/navbar.html");
    loadComponent("footer", "components/footer.html");
    updateNavbar();
});


// ================= SCROLL ANIMATION =================
window.addEventListener("scroll", () => {

    document.querySelectorAll(".card").forEach(card => {

        let position = card.getBoundingClientRect().top;
        let screen = window.innerHeight;

        if (position < screen - 100) {
            card.style.opacity = 1;
            card.style.transform = "translateY(0)";
        }

    });

});


// ================= LOGIN OVERLAY (OPTIONAL UI ONLY) =================
// These are ONLY UI helpers (no login logic)

function openLogin() {
    let overlay = document.getElementById("loginOverlay");
    if (overlay) overlay.classList.add("active");
}

function closeLogin() {
    let overlay = document.getElementById("loginOverlay");
    if (overlay) overlay.classList.remove("active");
}


// ================= SAFE LOGIN HANDLER (OPTIONAL ONLY) =================
// ⚠️ DO NOT use this for real login if you're already using login.html logic

function doLogin() {
    alert("This login is disabled. Use main login page.");
}
function updateNavbar() {

    const user = localStorage.getItem("loggedInUser");

    const student = document.querySelectorAll(".student-only");
    const publicLinks = document.querySelectorAll(".public-only");

    if (user) {
        student.forEach(el => el.style.display = "inline-block");
        publicLinks.forEach(el => el.style.display = "none");
    } else {
        student.forEach(el => el.style.display = "none");
        publicLinks.forEach(el => el.style.display = "inline-block");
    }
}
// logout
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}

function initNavbarSystem() {
    updateNavbar();
}

// wait until EVERYTHING is loaded including fetch navbar
window.addEventListener("load", () => {
    setTimeout(() => {
        updateNavbar();
    }, 200);
});
function loadComponent(id, file) {
    fetch(file)
        .then(res => res.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;

            // WAIT for DOM update
            setTimeout(() => {
                updateNavbar();
            }, 50);
        });
}

document.addEventListener("DOMContentLoaded", () => {
    loadComponent("navbar", "components/navbar.html");
    loadComponent("footer", "components/footer.html");
});
function openImage(img){
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = img.src;
}

function closeImage(){
    document.getElementById("lightbox").style.display = "none";
}
document.addEventListener("DOMContentLoaded", () => {

    // GALLERY LIGHTBOX FIX (SAFE ISOLATED)

    window.openImage = function(img){
        const box = document.getElementById("lightbox");
        const boxImg = document.getElementById("lightbox-img");

        if (box && boxImg) {
            box.style.display = "flex";
            boxImg.src = img.src;
        }
    };

    window.closeImage = function(){
        const box = document.getElementById("lightbox");
        if (box) {
            box.style.display = "none";
        }
    };

});
function sendMessage() {

    let status = document.getElementById("contactStatus");

    status.innerText = "We will contact you soon...";

    status.style.color = "#00ffcc";

    // optional: clear message after 3 sec
    setTimeout(() => {
        status.innerText = "";
    }, 4000);
}
function openImage(img){
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = img.src;
}

function closeImage(){
    document.getElementById("lightbox").style.display = "none";
}