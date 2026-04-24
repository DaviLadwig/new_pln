//header mobile
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

//SCRIPT PREVIEW: DEIXA AS ABAS FUNCIONAIS==============================================
const tabs = document.querySelectorAll('.preview-tab');
const cards = document.querySelectorAll('.preview-card');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(btn => btn.classList.remove('active'));
        tab.classList.add('active');

        const category = tab.dataset.tab;

        cards.forEach(card => {
            if (card.dataset.category === category) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

//SCRIPT INDICADORES========================================================================
const counters = document.querySelectorAll('.counter');
const statsSection = document.querySelector('.stats-highlight');

let started = false;

function animateCounter(counter) {
    const target = +counter.getAttribute('data-target');
    const duration = 1800;
    const startTime = performance.now();

    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const easeOut = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(easeOut * target);

        counter.textContent = value.toLocaleString('pt-BR');

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target.toLocaleString('pt-BR');
        }
    }

    requestAnimationFrame(updateCounter);
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !started) {
            started = true;
            counters.forEach(counter => animateCounter(counter));
        }
    });
}, {
    threshold: 0.4
});

observer.observe(statsSection);

//FAQ=======================================================================================================
const premiumFaqItems = document.querySelectorAll('.faq-premium__item');

premiumFaqItems.forEach(item => {
    const button = item.querySelector('.faq-premium__question');

    button.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        premiumFaqItems.forEach(faq => faq.classList.remove('active'));

        if (!isActive) {
            item.classList.add('active');
        }
    });
});

/*
BOTÃO LIGAR E DESLIGAR AUDIO
*/

const soundButtons = document.querySelectorAll('.insta-sound');

soundButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();

        const card = button.closest('.insta-card');
        const video = card.querySelector('video');
        const icon = button.querySelector('i');

        video.muted = !video.muted;

        if (video.muted) {
            icon.className = 'bi bi-volume-mute-fill';
            button.setAttribute('aria-label', 'Ativar áudio');
        } else {
            icon.className = 'bi bi-volume-up-fill';
            button.setAttribute('aria-label', 'Desativar áudio');
            video.play();
        }
    });
});