function checkAnswer(answer) {
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('result-text');
    const nextBtn = document.getElementById('next-btn');

    resultDiv.style.display = 'block';

    if (answer === 'certo') {
        resultText.innerHTML = '🎉 <strong>Correto!</strong> Seu sorriso tem um poder especial!<br><br>Agora vamos para a próxima página...';
        nextBtn.style.display = 'inline-block';
        playHeartSound();
    } else {
        resultText.innerHTML = '💭 Tente novamente! Leia o código com calma.';
        nextBtn.style.display = 'none';
    }
}

function goToNextPage() {
    document.body.classList.add('fade-out');
    setTimeout(() => {
        window.location.href = 'page2.html';
    }, 600);
}

function playHeartSound() {
    const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_7e47dbff19.mp3?filename=heartbeat-110251.mp3');
    audio.play();
}