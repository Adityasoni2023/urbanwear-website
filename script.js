const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
// 

// Wishlist

const hearts = document.querySelectorAll(".wishlist");

hearts.forEach((heart)=>{

heart.addEventListener("click",()=>{

heart.classList.toggle("ri-heart-fill");

heart.classList.toggle("ri-heart-line");

heart.style.color="red";

});

});


// Add To Cart

const cartButtons=document.querySelectorAll(".cart-btn");

cartButtons.forEach((btn)=>{

btn.addEventListener("click",()=>{

btn.innerHTML="✔ Added";

btn.style.background="green";

});

});
// 
// Newsletter

const newsletter = document.querySelector(".newsletter-form");

newsletter.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you for subscribing!");

newsletter.reset();

});