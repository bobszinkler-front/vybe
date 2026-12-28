// PROGRESSBAR TRACK
const progressBar = document.querySelector(".track__progressbar__input");

progressBar.addEventListener("input", () => {
    progressBar.style.setProperty("--progress", `${progressBar.value}%`);
});

// PROGRESSBAR VOLUME
const volumeSlider = document.querySelector(".track__volume__range");
const volumeValue = document.querySelector(".track__volume__value");

function updateVolume() {
    volumeSlider.style.setProperty("--progress", `${volumeSlider.value}%`);
    volumeValue.textContent = `${volumeSlider.value}%`;
}

updateVolume();

volumeSlider.addEventListener("input", updateVolume);