let btn = document.querySelectorAll(".box");

let player0 = true;
let player1 = false ;

btn.forEach((box)=>{
    box.addEventListener("click" , () =>{
        if(player0){
            box.innerText = "X"
            player0 = false ;
        }

        else{
            box.innerText = "O";
            player0 = true ;
        }
        box.disabled = true ;
    })
})


