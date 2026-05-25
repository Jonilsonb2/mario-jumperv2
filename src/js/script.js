const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const clouds = document.querySelector('.clouds');
const fim = document.querySelector('.fim');
const restartButton = document.querySelector('.restart');

const jump = () => {
    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 700);
}

const loop = setInterval(() => {
  const pipePosition = pipe.offsetLeft;
  const cloudsPosition = clouds.offsetLeft;
  const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    if (pipePosition <= 80 && marioPosition < 80 && pipePosition > 0) {
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        clouds.style.animation = 'none';
        clouds.style.left = `${cloudsPosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`; 

        mario.src = 'src/img/gameover.png';
        mario.style.width = '55px';
        mario.style.marginLeft = '30px';

        fim.src = 'src/img/fim.png';
        fim.style.display = 'block';

        restartButton.style.display = 'block';
    }
}, 10);

// teclado
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        jump();
    }
});

// toque na tela
document.addEventListener('touchstart', () => {
    jump();
});

// clique do mouse
document.addEventListener('click', () => {
    jump();
});