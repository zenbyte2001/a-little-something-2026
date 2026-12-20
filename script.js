const screens = document.querySelectorAll(".screen");
const navigationButtons = document.querySelectorAll("[data-go]");

function showScreen(screenId) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const selectedScreen = document.getElementById(screenId);

    if (selectedScreen) {
        selectedScreen.classList.add("active");
    }

}

navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        const destination = button.getAttribute("data-go");

        showScreen(destination);

    });

});