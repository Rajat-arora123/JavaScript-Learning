let btn = document.querySelector(".badla");
let div = document.querySelector("div");

btn.onclick = () =>{
    div.style.color="black";
    div.style.backgroundColor = "blue"
}

btn.ondblclick = () =>{
    div.style.backgroundColor= "red"
}

btn.onmouseover = (e) =>{
    console.log(e.type);
    console.log(e.clientX);
}


//to change the background color making a toggle button

let modeBtn = document.querySelector(".toggle");
let modeType = "light";

modeBtn.addEventListener("click" , () =>{
    if(modeType === "light"){
        modeType = "dark";
        console.log(modeType);
        document.querySelector("body").style.backgroundColor= "black"
    }
    else{
        modeType = "light";
        console.log(modeType);
        document.querySelector("body").style.backgroundColor = "white"
    }
})
