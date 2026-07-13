// ==========================
// Language Switch AR / EN
// ==========================

const langBtn = document.getElementById("langBtn");

let arabic = false;


langBtn.addEventListener("click", () => {

    arabic = !arabic;


    document.documentElement.dir = arabic ? "rtl" : "ltr";

    document.documentElement.lang = arabic ? "ar" : "en";



    document.querySelectorAll("[data-en]").forEach(element => {


        element.textContent = arabic

        ? element.dataset.ar

        : element.dataset.en;


    });



    langBtn.textContent = arabic ? "EN" : "AR";


});






// ==========================
// Hero Parallax Effect
// ==========================


const hero = document.querySelector(".hero");



window.addEventListener("mousemove", (e)=>{


    if(hero){


        let x = (e.clientX / window.innerWidth - 0.5) * 15;

        let y = (e.clientY / window.innerHeight - 0.5) * 15;



        hero.style.transform =

        `translate(${x}px, ${y}px)`;


    }


});







// ==========================
// Scroll Reveal Animation
// ==========================



const sections = document.querySelectorAll("section");



window.addEventListener("scroll", ()=>{


    sections.forEach(section=>{


        let position = section.getBoundingClientRect().top;


        let screenHeight = window.innerHeight;



        if(position < screenHeight - 100){


            section.style.opacity = "1";

            section.style.transform = "translateY(0)";


        }



    });


});







// ==========================
// Horse Power Counters
// ==========================


const counters = document.querySelectorAll(".counter");



counters.forEach(counter => {



let target = Number(counter.dataset.target);


let current = 0;



let speed = target / 80;



const updateCounter = ()=>{


    if(current < target){


        current += speed;


        counter.innerText = Math.ceil(current);



        setTimeout(updateCounter,20);


    }

    else{


        counter.innerText = target + "+";


    }


};



updateCounter();



});








// ==========================
// Smooth WhatsApp Button
// ==========================


const whatsapp = document.querySelector(".whatsapp");


if(whatsapp){


whatsapp.addEventListener("click",()=>{


window.open(
"https://wa.me/962000000000",
"_blank"
);


});


}
// ==========================
// Typing Animation
// ==========================


const words = [

    "ECU Tuning",

    "Stage 1 Performance",

    "Horse Power Upgrade",

    "Engine Optimization"

];


let wordIndex = 0;

let charIndex = 0;

let deleting = false;


const typingText = document.getElementById("typing-text");



function typeEffect(){


    let currentWord = words[wordIndex];



    if(!deleting){


        typingText.textContent = 
        currentWord.substring(0,charIndex++);



        if(charIndex > currentWord.length){

            deleting = true;

            setTimeout(typeEffect,1500);

            return;

        }


    }else{


        typingText.textContent = 
        currentWord.substring(0,charIndex--);



        if(charIndex === 0){


            deleting=false;


            wordIndex++;


            if(wordIndex >= words.length){

                wordIndex=0;

            }


        }


    }


    setTimeout(typeEffect,100);

}



typeEffect();
