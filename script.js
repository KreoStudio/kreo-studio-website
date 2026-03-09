// Hamburger Menu Toggle
function toggleMenu(){
document.getElementById("nav").classList.toggle("active");
}

// Navbar scroll glass effect
window.addEventListener("scroll", function(){
let header=document.querySelector("header");
header.classList.toggle("scrolled", window.scrollY>50);
});

// Scroll reveal
function reveal(){
  let reveals=document.querySelectorAll(".reveal");
  for(let i=0;i<reveals.length;i++){
    let windowHeight=window.innerHeight;
    let revealTop=reveals[i].getBoundingClientRect().top;
    let revealPoint=100;
    if(revealTop < windowHeight - revealPoint){
      setTimeout(()=>{
        reveals[i].classList.add("active");
      }, i*150); // delay each item 150ms
    }
  }
}

window.addEventListener("scroll",reveal);
reveal(); // run on load

const btn = document.querySelector(".start-btn");

btn.addEventListener("click", () => {

btn.style.transform = "scale(0.9)";

setTimeout(()=>{
btn.style.transform = "scale(1)";
},200);

});

