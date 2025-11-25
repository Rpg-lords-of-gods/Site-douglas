function checkAnswer(answer) {
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('result-text');
    const nextBtn = document.getElementById('next-btn');

    resultDiv.style.display = 'block';

    if (answer === 'certo') {
        resultText.innerHTML = '💖 <strong>Exatamente!</strong> É assim que me sinto — um computador completamente apaixonado por você! 💻💞<br><br>Meu "sistema emocional" entra em loop só de pensar em ti!';
        nextBtn.style.display = 'inline-block';
        playHeartSound();
    } else {
        resultText.innerHTML = '💭 Pense bem! Tem "coração" (CPU), "memória" (RAM) e fica em "loop"... 💻';
        nextBtn.style.display = 'none';
    }
}

function goToNextPage() {
    document.body.classList.add('fade-out');
    setTimeout(() => {
        window.location.href = 'page5.html';
    }, 600);
}

function playHeartSound() {
    const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_7e47dbff19.mp3?filename=heartbeat-110251.mp3');
    audio.play();
}
