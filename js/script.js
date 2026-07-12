/* =====================================================
        SCRIPT.JS PART 1
        LOADER + NAVBAR + SMOOTH SCROLL
===================================================== */



/* ===========================
        LOADER
=========================== */

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    loader.style.opacity = "0";

    loader.style.visibility = "hidden";

    loader.style.transition = "0.6s ease";

});





/* ===========================
        STICKY NAVBAR
=========================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});





/* ===========================
        ACTIVE NAV LINKS
=========================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});





/* ===========================
        SMOOTH SCROLL
=========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});





/* ===========================
        MOBILE MENU
=========================== */

const menuBtn = document.querySelector(".menu-btn");

const navMenu = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});





/* ===========================
        CLOSE MENU AFTER CLICK
=========================== */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});
/* =====================================================
        SCRIPT.JS PART 2
        SCROLL REVEAL + COUNTERS + TYPING
===================================================== */



/* ===========================
        SCROLL REVEAL
=========================== */

const hiddenElements = document.querySelectorAll(

    "section, .project, .skill-card, .profile-box, .certificate-card, .experience-card"

);

const revealObserver = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

},

{

    threshold:0.15

}

);



hiddenElements.forEach(el=>{

    el.classList.add("hidden");

    revealObserver.observe(el);

});





/* ===========================
        ANIMATED COUNTERS
=========================== */

const counters = document.querySelectorAll(".stat h3");

let counterStarted = false;



function startCounters(){

    if(counterStarted) return;

    counterStarted = true;



    counters.forEach(counter=>{

        const text = counter.innerText;

        const target = parseInt(text);

        const suffix = text.replace(target,"");



        let value = 0;

        const increment = Math.ceil(target/80);



        const update=()=>{

            value += increment;



            if(value>=target){

                counter.innerText = target + suffix;

            }

            else{

                counter.innerText = value + suffix;

                requestAnimationFrame(update);

            }

        };



        update();

    });

}



const statSection = document.querySelector(".hero-stats");



const statObserver = new IntersectionObserver(

(entries)=>{

    if(entries[0].isIntersecting){

        startCounters();

    }

},

{

    threshold:0.4

}

);



if(statSection){

    statObserver.observe(statSection);

}





/* ===========================
        TYPING EFFECT
=========================== */

const typingElement = document.querySelector(".hero-small");



const words = [

    "FRONTEND DEVELOPER",

    "PROBLEM SOLVER",

    "220+ LEETCODE",

    "UI ENTHUSIAST"

];



let wordIndex = 0;

let charIndex = 0;

let deleting = false;



function typeEffect(){



    if(!typingElement) return;



    const currentWord = words[wordIndex];



    if(!deleting){

        typingElement.innerHTML = currentWord.substring(0,charIndex++);

    }

    else{

        typingElement.innerHTML = currentWord.substring(0,charIndex--);

    }



    let speed = 90;



    if(!deleting && charIndex === currentWord.length+1){

        deleting = true;

        speed = 1800;

    }



    if(deleting && charIndex===0){

        deleting=false;

        wordIndex++;

        if(wordIndex>=words.length){

            wordIndex=0;

        }

        speed=300;

    }



    setTimeout(typeEffect,speed);

}



typeEffect();
/* =====================================================
        SCRIPT.JS PART 3
        PREMIUM INTERACTIONS
===================================================== */



/* ===========================
        CUSTOM CURSOR
=========================== */

const cursor = document.querySelector(".cursor");
const cursorBlur = document.querySelector(".cursor-blur");

document.addEventListener("mousemove", (e) => {

    if(cursor){

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    }

    if(cursorBlur){

        cursorBlur.style.left = e.clientX + "px";
        cursorBlur.style.top = e.clientY + "px";

    }

});



document.querySelectorAll("a,button,.skill-card,.project,.profile-box,.certificate-card,.experience-card")
.forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        if(cursor){
            cursor.classList.add("cursor-grow");
        }

    });

    item.addEventListener("mouseleave",()=>{

        if(cursor){
            cursor.classList.remove("cursor-grow");
        }

    });

});





/* ===========================
        MAGNETIC BUTTONS
=========================== */

document.querySelectorAll(".btn").forEach(button=>{

    button.addEventListener("mousemove",(e)=>{

        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width/2;

        const y = e.clientY - rect.top - rect.height/2;

        button.style.transform =
        `translate(${x*0.18}px,${y*0.18}px)`;

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="translate(0,0)";

    });

});





/* ===========================
        PROJECT TILT
=========================== */

document.querySelectorAll(".project-image").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY = ((x/rect.width)-0.5)*14;

        const rotateX = ((y/rect.height)-0.5)*-14;

        card.style.transform =
        `perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.02)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

    });

});





/* ===========================
        BACK TO TOP
=========================== */

const backTop = document.createElement("button");

backTop.innerHTML = "↑";

backTop.className = "back-to-top";

document.body.appendChild(backTop);



window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        backTop.classList.add("show-top");

    }else{

        backTop.classList.remove("show-top");

    }

});



backTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});





/* ===========================
        PARALLAX HERO
=========================== */

const hero = document.querySelector(".hero");

window.addEventListener("mousemove",(e)=>{

    if(!hero) return;

    const x = (window.innerWidth/2 - e.clientX)/40;

    const y = (window.innerHeight/2 - e.clientY)/40;

    hero.style.backgroundPosition = `${x}px ${y}px`;

});





/* ===========================
        FOOTER YEAR
=========================== */

const footerYear = document.querySelector(".footer-bottom p");

if(footerYear){

    footerYear.innerHTML =
    `© ${new Date().getFullYear()} Shantanu Katiyar. All Rights Reserved.`;

}





/* ===========================
        CONSOLE MESSAGE
=========================== */

console.log(
"%c👋 Hey Developer! Thanks for checking my portfolio.",
"color:#6366F1;font-size:18px;font-weight:bold;"
);

console.log(
"%cLet's connect on LinkedIn 🚀",
"color:#06B6D4;font-size:14px;"
);