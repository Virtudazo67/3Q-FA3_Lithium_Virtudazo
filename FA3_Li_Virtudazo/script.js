function pageLoaded() {
    document.getElementById("myname").innerHTML = "Schian";

    let userAgreed = confirm("Allow this site to store cookies?");
    if (userAgreed) {
        document.getElementById("cookies").innerHTML = "Cookies stored.";
    } else {
        document.getElementById("cookies").innerHTML = "Cookies not stored.";
    }
}

function hoverMessage() {
    document.getElementById("message").innerHTML = "You hovered on the heading!";
}

function changeMessage() {
    document.getElementById("btn1").innerHTML = "If you see beauty in something, don't wait for others to agree";
}

function changeColor() {
    let btn2 = document.getElementById("btn2");
    btn2.style.color = "Pink"; 
    btn2.innerHTML = "Color Changed!";
}