function moveRandomEL(elm) {
    elm.style.position = "fixed";
    // Keeps the button within the visible screen area (10% to 90%)
    elm.style.top = Math.floor(Math.random() * 80 + 10) + "%";
    elm.style.left = Math.floor(Math.random() * 80 + 10) + "%";
}

const moveRandom = document.querySelector("#move-random");

// Prevents clicking/hovering on Desktop
moveRandom.addEventListener("mouseenter", function (e) {
    moveRandomEL(e.target);
});

// Prevents clicking/tapping on Mobile
moveRandom.addEventListener("click", function (e) {
    e.preventDefault();
    moveRandomEL(e.target);
});

moveRandom.addEventListener("touchstart", function (e) {
    e.preventDefault();
    moveRandomEL(e.target);
});