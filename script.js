const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
if (menu) {
  menu.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    nav.style.position = 'absolute';
    nav.style.top = '74px';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.padding = '20px';
    nav.style.background = '#061632';
    nav.style.flexDirection = 'column';
  });
}
