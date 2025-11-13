const top_hero = document.querySelector('.top-hero');


window.addEventListener('scroll', function() {
    if (window.scrollY > 110) {
        top_hero.classList.add('show');
    }
    else {
        top_hero.classList.remove('show');
    }
});