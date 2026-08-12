const opening = document.getElementById("opening");
const letter = document.getElementById("letter");
const openButton = document.getElementById("openButton");
const music = document.getElementById("music");

openButton.addEventListener("click", function () {

    // Tampilkan surat
    opening.style.display = "none";
    letter.style.display = "block";

    // Putar lagu
    music.currentTime = 0;
    music.play()
        .then(() => {
            console.log("Lagu berhasil diputar");
        })
        .catch((error) => {
            console.log("Lagu gagal diputar:", error);
        });
});