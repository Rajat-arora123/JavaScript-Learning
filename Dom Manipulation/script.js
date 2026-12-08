let el = document.createElement("button");

el.innerText = "click me";

let sher = document.querySelector("body");
sher.prepend(el);

el.style.backgroundColor = "red"
el.style.color = "white"
