function checkAnswer(answer) {
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('result-text');
    const nextBtn = document.getElementById('next-btn');

    resultDiv.style.display = 'block';

    if (answer === 'certo') {
        resultText.innerHTML = '🌟 <strong>Perfeito!</strong> Você entende de concatenação!<br><br>Biopark + Isabelli = Combinação perfeita! 💕';
        nextBtn.style.display = 'inline-block';
        playSuccessSound();
    } else {
        resultText.innerHTML = '💭 Quase! Lembre-se: o sinal "+" junta textos (strings)!';
        nextBtn.style.display = 'none';
    }
}

function goToNextPage() {
    document.body.classList.add('fade-out');
    setTimeout(() => {
        window.location.href = 'page3.html';
    }, 600);
}

function playSuccessSound() {
    const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_76a6ee73f1.mp3?filename=soft-bell-notification-112128.mp3');
    audio.play();
}
