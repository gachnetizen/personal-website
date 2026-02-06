document.addEventListener("DOMContentLoaded", () => {

   
    const pageColors = {
        "Homepage.html": "#e3f2fd",
        "Childhood.html": "#fce4ec",
        "Education.html": "#e8f5e9",
        "Skills.html": "#fff3e0",
        "Aspirations.html": "#ede7f6",
        "Contact.html": "#f3e5f5"
    };

    const page = window.location.pathname.split("/").pop();
    document.body.style.backgroundColor =
        pageColors[page] || "#f4f4f4";

    document.body.classList.add("fade-in");
});


function changeText() {
    const text = document.getElementById("dynamicText");
    text.innerHTML = " Updated";
    text.classList.add("bounce");

    setTimeout(() => text.classList.remove("bounce"), 600);
}


function changeBackground() {
    document.body.classList.toggle("alt-bg");
}

function welcomeMessage() {
    alert("Welcome");
}


function validateForm() {
    const name = document.getElementById("name").value;

    if (name === "") {
        alert("Please enter your name ");
        return false;
    }

    alert("Thank you, " + name + "! Form submitted successfully.");
    return true;
}


























