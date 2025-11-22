const themeKey = "theme"

window.onload = function () {
    let body = document.body;
    let tombol = document.getElementById("toggle-mode");

    function setMode(mode) {
        if (mode === "dark") {
            body.classList.add("dark");
            localStorage.setItem(themeKey, "dark")
        } else {
            body.classList.remove("dark");
            localStorage.setItem(themeKey, "ligth");
        }
    }

    tombol.addEventListener("click", function () {
        const isDark = body.classList.contains("dark");

        if (isDark) {
            setMode("ligth");
        } else {
            setMode("dark")
        }
    });

    const mode = this.localStorage.getItem(themeKey)
    if(mode === "dark"){
        setMode("dark")
    } else {
        setMode("ligth")
    }

};