const top_hero = document.querySelector('.top-hero');
const default_layer= document.querySelector('.default-layer');

let lastscroll = 0;

window.addEventListener('scroll', function() {
    const currentscroll = window.scrollY;

    if (currentscroll > 110) {
        top_hero.classList.add('show');
        default_layer.classList.add("hide")
    }
    else {
        top_hero.classList.remove('show');
        default_layer.classList.remove("hide")
        top_hero.classList.remove('scroll-up');
    }

    if (currentscroll > lastscroll && currentscroll > 110) {
        default_layer.classList.add('hide');
        top_hero.classList.remove('scroll-up');
    }
    else if (currentscroll < lastscroll && currentscroll > 110) {
        default_layer.classList.remove('hide');
        top_hero.classList.add('scroll-up');
    };
    lastscroll = currentscroll;
});

const eligibility_form = document.querySelector('.eligibility-form');
const phase_one = document.querySelector('.phase-1');
const phase_two = document.querySelector('.phase-2');
const main_body = document.querySelector('.main-body');
const household = document.querySelector('.eligibility');

let web = 0

window.addEventListener("load", function(){
    main_body.classList.add("loaded");
});
window.addEventListener("scroll", function(){
    const halfscroll = window.scrollY
    if(halfscroll > 100) {
        household.classList.add("fade");
    };
    else{
        household.classList.remove("fade");
    };
    web = halfscroll;
});


function nextphase() {
     
    phase_one.classList.remove('active');
    setTimeout(function(){
        phase_one.style.display = "none";
        phase_two.style.display = "block";

            setTimeout(function(){
            phase_two.classList.add('active')
        }, 100);

    }, 800);
}

addEventListener("submit", function(e){
    e.preventDefault();
    alert("Your eligibility has been submitted successfully");
    this.reset();
});

