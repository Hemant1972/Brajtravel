

const menuBtn = document.querySelector(".fa-bars");
const navbar = document.querySelector(".navbar");
const header = document.querySelector("header");
const navLinks = document.querySelectorAll(".navbar a");

// Mobile Menu Toggle
menuBtn.addEventListener("click", () => {

    menuBtn.classList.toggle("fa-times");
    navbar.classList.toggle("nav-toggle");

});

// Close Menu on Link Click
navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        menuBtn.classList.remove("fa-times");
        navbar.classList.remove("nav-toggle");

    });

});

// Scroll Effect
window.addEventListener("scroll",()=>{

    if(window.scrollY>30){

        header.classList.add("header-active");

    }else{

        header.classList.remove("header-active");

    }

});

// Active Menu
const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-150;

        const sectionHeight=section.offsetHeight;

        if(window.scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

