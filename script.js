// Crear corazones brillantes en el fondo
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('background-heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    heart.style.opacity = Math.random() * 0.5 + 0.5;
    heart.style.fontSize = Math.random() * 15 + 10 + 'px';
    heart.innerHTML = '❤️';
    document.getElementById('hearts-background').appendChild(heart);

    heart.addEventListener('animationend', () => heart.remove());
}

// Crear corazones cada 300ms
setInterval(createHeart, 300);

// Manejar la interacción con la carta
document.querySelector('.letter').addEventListener('click', function() {
    if (!this.classList.contains('open')) {
        this.classList.add('open');
        
        // Animar el osito cuando se abre la carta
        const bearFace = document.querySelector('.bear-face');
        const leftArm = document.querySelector('.left-arm');
        const rightArm = document.querySelector('.right-arm');
        
        bearFace.style.transform = 'scale(1.1)';
        leftArm.style.transform = 'rotate(45deg)';
        rightArm.style.transform = 'rotate(-45deg)';
        
        // Hacer que el osito "mire" la carta
        const eyes = document.querySelectorAll('.eye');
        eyes.forEach(eye => {
            eye.style.transform = 'translateY(5px)';
        });
        
        // Reproducir sonido
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-sweet-kitty-meow-93.mp3');
        audio.play();
    }
});

// Agregar estilos para los corazones del fondo
const style = document.createElement('style');
style.textContent = `
    .background-heart {
        position: fixed;
        user-select: none;
        animation: falling linear forwards;
        filter: drop-shadow(0 0 10px rgba(255, 105, 180, 0.7));
    }

    @keyframes falling {
        0% {
            transform: translateY(-10vh) scale(0);
        }
        50% {
            transform: translateY(50vh) scale(1);
        }
        100% {
            transform: translateY(110vh) scale(0.5);
        }
    }
`;
document.head.appendChild(style);
