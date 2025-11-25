function checkAnswer(answer) {
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('result-text');
    const nextBtn = document.getElementById('next-btn');

    resultDiv.style.display = 'block';

    if (answer === 'certo') {
        resultText.innerHTML = '💞 <strong>Perfeito!</strong> Esse loop representa meus sentimentos por você — algo que nunca acaba! ♾️<br><br>Estou sempre pensando em você, sorrindo sem motivo e com o coração acelerado. 💖';
        nextBtn.style.display = 'inline-block';
        playHeartSound();
    } else {
        resultText.innerHTML = '💭 Pense com carinho... o que é algo que nunca acaba e me faz sorrir só de lembrar de você?';
        nextBtn.style.display = 'none';
    }
}

function goToNextPage() {
    document.body.classList.add('fade-out');
    setTimeout(() => {
        window.location.href = 'page6.html';
    }, 600);
}

function playHeartSound() {
    const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_7e47dbff19.mp3?filename=heartbeat-110251.mp3');
    audio.play();
}
