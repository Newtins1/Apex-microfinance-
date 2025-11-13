const top_hero = document.querySelector('.top-hero');
const drop_down = document.querySelector('.drop-down');

window.addEventListener('scroll', function() {
    if (window.scrollY > 110) {
        top_hero.classList.add('show');
    }
    else {
        top_hero.classList.remove('show');
    }

    if (window.scrollY > 300) {
        drop_down.style.display = "none";
    }
    else {
        drop_down.style.display = "inline-block"
    }
});