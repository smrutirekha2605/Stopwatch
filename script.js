// Time variables
let hours = 0;
let minutes = 0;
let seconds = 0;

// Will store the interval reference
let timer = null;

// START the stopwatch
function start() {
    // Prevent multiple intervals
    if (timer !== null) {
        return;
    }

    timer = setInterval(function () {
        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        // Update the display
        document.getElementById("display").innerText =
            formatTime(hours) + ":" +
            formatTime(minutes) + ":" +
            formatTime(seconds);

    }, 1000);
}

// STOP the stopwatch
function stop() {
    clearInterval(timer);
    timer = null;
}

// RESET the stopwatch
function reset() {
    stop();
    hours = 0;
    minutes = 0;
    seconds = 0;

    document.getElementById("display").innerText = "00:00:00";
}

// Helper function to add leading zero
function formatTime(value) {
    return value < 10 ? "0" + value : value;
}
