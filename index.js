const p = document.querySelector("p");
const div = document.querySelector("div");

let hours = 1
let minutes = 1
let seconds = 5
p.textContent = hours + ":" + minutes + ":" + seconds
const id = () => {
    setInterval(() => {
    seconds--;
    div.style.transform = "scale(1.2)";
    setTimeout(() => {
        div.style.transform = "scale(1)";
    }, )
    p.textContent = hours + ":" + minutes + ":" + seconds
    if (seconds == 0 && minutes > 0) {
        seconds = 59
        minutes = minutes - 1
    }
    if (seconds == 0 && hours > 0) {
        hours = hours - 1
        minutes = 59
        seconds = 59
    }
    if (seconds == 0 && minutes == 0 && hours == 0) {
        clearInterval(id)
    }
}, 1000)};

id()