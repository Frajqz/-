const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const gifOverlay = document.querySelector('.gif-overlay');
const gifImg = document.getElementById('gif-img');
let currentIndex = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

const gifNames = ['gif_image1.gif', 'gif_image2.gif', 'gif_image1.gif', 'gif_image2.gif', 'gif_image1.gif'];
const fartSounds = ['farts-26.mp3', 'farts-7.mp3', 'farts-4.mp3', 'long-fart.mp3'];

function playGif(index) {
    gifImg.src = gifNames[index];
    gifOverlay.style.display = 'flex';
    // Play random fart sound
    const audio = new Audio(fartSounds[Math.floor(Math.random() * fartSounds.length)]);
    audio.play();
    setTimeout(() => {
        gifOverlay.style.display = 'none';
        showSlide(index);
    }, 2000);
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    playGif(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    playGif(currentIndex);
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Инициализация
showSlide(currentIndex);
