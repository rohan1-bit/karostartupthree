function openPopup(){

document.getElementById("popup").style.display="block"

}

function closePopup(){

document.getElementById("popup").style.display="none"

}

function submitForm(){

alert("Application Submitted!")

closePopup()

}

/* SCROLL REVEAL ANIMATION */

function reveal(){

let reveals=document.querySelectorAll(".reveal")

for(let i=0;i<reveals.length;i++){

let windowHeight=window.innerHeight

let elementTop=reveals[i].getBoundingClientRect().top

let visible=150

if(elementTop < windowHeight - visible){

reveals[i].classList.add("active")

}

}

}

window.addEventListener("scroll",reveal)

/* SMOOTH SCROLL */

document.querySelectorAll("nav a").forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault()

document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior:"smooth"
})

})

})