let menu = document.querySelector(".contexts")
window.addEventListener("contextmenu", function(e) {
    e.preventDefault()
    menu.style.display = "block"
    menu.style.left = e.pageX + "px"
    menu.style.top = e.pageY + "px"
})

window.addEventListener("click", function() {
    menu.style.display = "none"
})

let windowdiv = document.querySelector(".window")

let center = document.querySelector(".center")
let flag = 0 
center.addEventListener("click", function(det) {
    if(flag === 0){
        if(det.target.id === "1"){
            windowdiv.style.scale = 1
        }
        flag = 1
    }else{
        if(det.target.id === "1"){
            windowdiv.style.scale = 0
        }
        flag = 0
    }
    
})