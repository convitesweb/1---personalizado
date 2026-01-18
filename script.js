const daysEl = document.querySelector("#countdown-days");
const hoursEl = document.querySelector("#countdown-hours");
const minutesEl = document.querySelector("#countdown-minutes");

const getTargetDate = () => {
    const now = new Date();
    let target = new Date(now.getFullYear(), 2, 16, 16, 0, 0);
    if (now > target) {
        target = new Date(now.getFullYear() + 1, 2, 16, 16, 0, 0);
    }
    return target;
};

const targetDate = getTargetDate();

const pad2 = (value) => String(value).padStart(2, "0");

const updateCountdown = () => {
    if (!daysEl || !hoursEl || !minutesEl) return;

    const now = new Date();
    let diff = targetDate - now;
    if (diff < 0) diff = 0;

    const totalMinutes = Math.floor(diff / 60000);
    const days = Math.floor(totalMinutes / 1440);
    const hours = Math.floor((totalMinutes % 1440) / 60);
    const minutes = totalMinutes % 60;

    daysEl.textContent = pad2(days);
    hoursEl.textContent = pad2(hours);
    minutesEl.textContent = pad2(minutes);
};

updateCountdown();
setInterval(updateCountdown, 1000);

// Audio control
const audioBtn = document.querySelector(".audio-btn");
const audioIcon = document.querySelector(".audio-btn__icon");
const bgMusic = document.querySelector("#bg-music");

if (audioBtn && bgMusic) {
    let isPlaying = false;

    audioBtn.addEventListener("click", () => {
        if (isPlaying) {
            bgMusic.pause();
            audioIcon.textContent = "🔇";
        } else {
            bgMusic.play();
            audioIcon.textContent = "🔊";
        }
        isPlaying = !isPlaying;
    });
}
