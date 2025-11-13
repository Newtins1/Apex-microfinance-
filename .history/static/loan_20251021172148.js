const top_hero = document.querySelector('.top-hero');
const default_layer= document.querySelector('.default-layer');

window.addEventListener('scroll', function() {
    if (window.scrollY > 110) {
        top_hero.classList.add('show');
        default_layer.classList.add("hide")
    }
    else {
        top_hero.classList.remove('show');
        default_layer.classList.remove("hide")
    }

    if (window.scrollY < 100) {
        default_layer.classList.add("intro")
    }
});

