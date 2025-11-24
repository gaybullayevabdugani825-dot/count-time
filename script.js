let ms = 0;
let interval;

function startTimer() {
  if (!interval) {
    interval = setInterval(() => {
      ms++;

      let hours = String(Math.floor(ms / 360000)).padStart(2, "0");
      let minutes = String(Math.floor((ms % 360000) / 6000)).padStart(2, "0");
      let seconds = String(Math.floor((ms % 6000) / 100)).padStart(2, "0");
      let milli = String(ms % 100).padStart(2, "0");

      document.getElementById("time").textContent =
        `${hours}:${minutes}:${seconds}.${milli}`;
    }, 10);
  }
}

function stopTimer() {
  clearInterval(interval);
  interval = null;
}

function resetTimer() {
  stopTimer();
  ms = 0;
  document.getElementById("time").textContent = "00:00:00.00";
}
