const button = document.getElementById('changeBtn');
const img = document.querySelector('.fullpageimg img');

if (button && img) {
  button.addEventListener('click', () => {
    img.src = 'download (2).jpg';
  });
}
import 'animate.css';