// Studio logo -> title screen -> game. A click or Enter/Space moves to the next step.
const intro = document.getElementById("intro");
const startSound = new Audio("./resources/sounds/Minimalist7.mp3");

const showTitle = () => intro.classList.add("show-title");
const logoTimer = setTimeout(showTitle, 3000);

function advance() {
    if (!intro.classList.contains("show-title")) {
        clearTimeout(logoTimer);
        showTitle();
        return;
    }
    if (intro.classList.contains("leaving")) return;

    startSound.play().catch(() => {});
    intro.classList.add("leaving");
    // The game is only loaded now, so no time passes while the intro is on screen.
    import("./script.js");
    setTimeout(() => intro.remove(), 600);
}

intro.addEventListener("click", advance);
intro.addEventListener("keydown", (event) => {
    if (event.repeat || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    advance();
});
intro.focus();
