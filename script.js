

const glass = document.querySelector(".magnifying-glass")
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");


let x = 0
let y = 0

document.onkeydown = function (event) {
    if (!event.key.includes("Arrow")) return

    if (event.key === "ArrowRight") x += 10
    if (event.key === "ArrowLeft") x -= 10
    if (event.key === "ArrowUp") y -= 10
    if (event.key === "ArrowDown") y += 10

    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;
    glass.style.left = x + "px";
    glass.style.top = y + "px";

    for (const candy of candies) {
        if (candy.offsetLeft === x && candy.offsetTop === y) {
            candy.classList.add("big")
            stage.classList.add("open-" + candy.id);
            new Audio("drawersound.mp3").play()
        } else {
            candy.classList.remove("big")
            stage.classList.remove("open-" + candy.id);
        }
    }

}