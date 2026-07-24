const button = document.querySelector('.menu-button');
const nav = document.querySelector('.site-header nav');
if (button && nav) {
  button.addEventListener('click', () => {
    nav.classList.toggle('open');
    button.textContent = nav.classList.contains('open') ? 'Close' : 'Menu';
  });
}