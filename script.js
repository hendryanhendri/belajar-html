
const menuToggle = document.getElementById('menu-toggle');
const navUl = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
    navUl.classList.toggle('active');
    if (navUl.classList.contains('active')) {
    menuToggle.textContent = '✖';
    } else {
    menuToggle.textContent = '☰';
    }
});