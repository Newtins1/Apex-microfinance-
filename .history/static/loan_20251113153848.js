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
    if(halfscroll > 110) {
        household.classList.add("fade");
    }
    else{
        household.classList.remove("fade");
    };
    web = halfscroll;
});


function nextphase() {


     const errorDiv = phase_one.querySelector(".phase1-error");
    const requiredFields = phase_one.querySelectorAll('input[required], select[required], textarea[required]');
    let allFilled = true;
    let firstEmpty = null;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            allFilled = false;
            field.style.border = "2px solid red"; // highlight
            if (!firstEmpty) firstEmpty = field;
        } else {
            field.style.border = "";
        }
    });

    if (!allFilled) {
        errorDiv.textContent = "Please fill all required fields to continue.";
        errorDiv.style.display = "block";
        void errorDiv.offsetWidth; // trigger reflow
        errorDiv.style.opacity = 1; // fade in

        // Scroll to first empty field
        firstEmpty.scrollIntoView({ behavior: "smooth", block: "center" });

        return; // stop execution
    }

    // Hide error if all filled
    errorDiv.style.opacity = 0;
    setTimeout(() => { errorDiv.style.display = "none"; }, 300);


    }

    
    phase_one.classList.remove("active", "call")
    setTimeout(function(){
        phase_one.style.display = "none";
        phase_two.style.display = "block";

         void phase_two.offsetWidth;

            setTimeout(function(){
            phase_two.classList.add('active')
        }, 100);

    }, 500);


function previousphase() {
    phase_one.classList.remove("active", "call")

    setTimeout(function(){
        phase_two.style.display = "none";
        phase_one.style.display = "block";

        void phase_one.offsetWidth;

        setTimeout(function(){
    phase_one.classList.add("call");
  }, 100);
    });
}

const input = document.querySelector("#phone");
const iti = window.intlTelInput(input, {
    initialCountry: "us",   // Default country
    preferredCountries: ["us", "gb", "ng", "au", "ca"], // Example list
    utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.19/js/utils.js",
  });

  // Optional: set hidden input to store full international number
  const form = document.querySelector(".phase-2");
  form.addEventListener("submit", function() {
    const fullNumber = iti.getNumber(); // returns +1123456789
    input.value = fullNumber;
  });

