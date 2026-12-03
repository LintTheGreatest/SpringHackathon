// ==========================================================
// Spring Hackathon: nav.js
// Follow the slides. Write your code under each task comment.
// ==========================================================

// N4: Open and close the menu when the Menu button is clicked
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
});
// S2 (stretch): Close the menu after a link is clicked
mainNav.addEventListener('click', (event) => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
});