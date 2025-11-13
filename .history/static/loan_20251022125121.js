const top_hero = document.querySelector('.top-hero');
const default_layer= document.querySelector('.default-layer');
let lastscroll = window.scrollY;

window.addEventListener('scroll', function() {
    const currentscroll = lastscroll;

    if (window.scrollY > 110) {
        top_hero.classList.add('show');
        default_layer.classList.add("hide")
    }
    else {
        top_hero.classList.remove('show');
        default_layer.classList.remove("hide")
    }
});

