console.log("Portal loaded");

window.onload = function () {

    let data = localStorage.getItem("loggedInUser");

    if (!data) {
        window.location.replace("login.html");
        return;
    }

    let user = JSON.parse(data);

    if (!user || !user.username) {
        localStorage.removeItem("loggedInUser");
        window.location.replace("login.html");
        return;
    }

    // FIXED IDs
    document.getElementById("studentname").innerText = user.username;

    // OPTIONAL: if class exists
    if (document.getElementById("studentclass")) {
        document.getElementById("studentclass").innerText =
            user.class || "Not Assigned";
    }
};

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}
function updateImage() {

    let file = document.getElementById("imageInput").files[0];

    if (!file) {
        alert("Please select an image!");
        return;
    }

    let reader = new FileReader();

    reader.onload = function (e) {

        let data = JSON.parse(localStorage.getItem("loggedInUser"));

        // update image
        data.image = e.target.result;

        // save back
        localStorage.setItem("loggedInUser", JSON.stringify(data));

        // update UI instantly
        document.getElementById("studentImage").src = data.image;

        alert("Profile image updated!");
    };

    reader.readAsDataURL(file);
}
// PROFILE COMPLETION LOGIC
let completion = 70;

let bar = document.getElementById("profileBar");
let text = document.getElementById("profileText");

function updateProgress(value){
    completion = value;
    bar.style.width = value + "%";
    text.innerText = value + "% Completed";
}

// Example (you can connect real data later)
updateProgress(85);
let admissions =
    JSON.parse(localStorage.getItem("admissions")) || [];

// assuming last login student = last admission
let student = admissions[admissions.length - 1];

if(student){

    document.getElementById("studentname").innerText =
        student.name;

    document.getElementById("studentcnic").innerText =
        "CNIC: " + student.cnic;
}
let presentDays = 0;
let totalDays = 30;

function markAttendance(){

    if(presentDays < totalDays){

        presentDays++;

        updateAttendance();
    }
}

function updateAttendance(){

    let percent = (presentDays / totalDays) * 100;

    document.getElementById("attendanceValue").innerText =
        `${presentDays}/${totalDays}`;

    document.getElementById("attendanceBar").style.width =
        percent + "%";
}
function updateImage(){

    let input = document.getElementById("imageInput");

    let file = input.files[0];

    if(!file){
        alert("Please select an image first");
        return;
    }

    let reader = new FileReader();

    reader.onload = function(e){

        let imageURL = e.target.result;

        // UPDATE IMAGE ON SCREEN
        document.getElementById("studentImage").src = imageURL;

        // SAVE IN LOCAL STORAGE (so it stays after refresh)
        localStorage.setItem("studentImage", imageURL);
    }

    reader.readAsDataURL(file);
}
window.onload = function(){

    let savedImage = localStorage.getItem("studentImage");

    if(savedImage){
        document.getElementById("studentImage").src = savedImage;
    }
}