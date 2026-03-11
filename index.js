const toggle = document.getElementById('toggle');
const flexy = document.getElementById('grid')
toggle.addEventListener('change', e => {
 flexy.classList.toggle('show-monthly');
});