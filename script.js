// =====================================
// DIGITAL CLOCK
// =====================================

const clock = document.getElementById("clock");
const date = document.getElementById("date");
const ampm = document.getElementById("ampm");

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let period = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;

    if (hours === 0) {

        hours = 12;

    }

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    clock.innerHTML =
        `${hours}:${minutes}:${seconds}`;

    ampm.innerHTML = period;

    const options = {

        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"

    };

    date.innerHTML =
        now.toLocaleDateString("en-US", options);

}

setInterval(updateClock, 1000);

updateClock();

// =====================================
// STOPWATCH
// =====================================

const display =
document.getElementById("display");

const startBtn =
document.getElementById("startBtn");

const pauseBtn =
document.getElementById("pauseBtn");

const resetBtn =
document.getElementById("resetBtn");

const lapBtn =
document.getElementById("lapBtn");

const laps =
document.getElementById("laps");

let timer = null;

let startTime = 0;

let elapsedTime = 0;

let running = false;

// =====================================

function updateStopwatch() {

    elapsedTime =
    Date.now() - startTime;

    let milliseconds =
    Math.floor((elapsedTime % 1000));

    let seconds =
    Math.floor((elapsedTime / 1000) % 60);

    let minutes =
    Math.floor((elapsedTime / (1000 * 60)) % 60);

    let hours =
    Math.floor((elapsedTime / (1000 * 60 * 60)));

    display.innerHTML =

        `${String(hours).padStart(2,"0")} :
         ${String(minutes).padStart(2,"0")} :
         ${String(seconds).padStart(2,"0")} :
         ${String(milliseconds).padStart(3,"0")}`;

}

// =====================================

startBtn.addEventListener("click", () => {

    if (!running) {

        running = true;

        startTime =
        Date.now() - elapsedTime;

        timer =
        setInterval(updateStopwatch, 10);

    }

});

// =====================================

pauseBtn.addEventListener("click", () => {

    running = false;

    clearInterval(timer);

});

// =====================================

resetBtn.addEventListener("click", () => {

    running = false;

    clearInterval(timer);

    elapsedTime = 0;

    display.innerHTML =
    "00 : 00 : 00 : 000";

    laps.innerHTML = "";

});

// =====================================

lapBtn.addEventListener("click", () => {

    if (!running) return;

    const li =
    document.createElement("li");

    li.innerHTML =

    `Lap ${laps.children.length + 1}
     - ${display.innerHTML}`;

    laps.prepend(li);

});