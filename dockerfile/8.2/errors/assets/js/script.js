document.addEventListener('DOMContentLoaded', function() {
    // Animation de l'icône
    const illust = document.querySelector('.error-illustration');
    if(illust) {
        illust.addEventListener('mouseover', () => {
            illust.style.animation = 'none';
            setTimeout(() => { illust.style.animation = ''; }, 10);
        });
    }

    // Confetti pour le bouton Accueil
    const homeBtn = document.getElementById('homeBtn');
    if(homeBtn) {
        homeBtn.addEventListener('click', function(e) {
            if(!e.target.classList.contains('no-confetti')) {
                // Petit effet visuel (à implémenter avec une lib si souhaité)
                this.classList.add('animate__animated', 'animate__pulse');
                setTimeout(() => {
                    this.classList.remove('animate__animated', 'animate__pulse');
                }, 1000);
            }
        });
    }
});
