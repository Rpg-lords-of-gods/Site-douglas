function checkAnswer() {
    const word1 = document.getElementById('word1').value.toLowerCase().trim();
    const word2 = document.getElementById('word2').value.toLowerCase().trim();
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('result-text');
    const nextBtn = document.getElementById('next-btn');

    resultDiv.style.display = 'block';

    if (word1 === 'atenção' && word2 === 'você') {
        resultText.innerHTML = '✨ <strong>Perfeito!</strong> Você completou corretamente!<br><br>"Assim como um código precisa de <strong>atenção</strong>, meu coração precisa de <strong>você</strong>." 💙';
        nextBtn.style.display = 'inline-block';
        playHeartSound();
    } else {
        resultText.innerHTML = '💭 Quase lá! A primeira palavra é "atenção" e a segunda... bem, você sabe 😉';
        nextBtn.style.display = 'none';
    }
}

function goToNextPage() {
    document.body.classList.add('fade-out');
    setTimeout(() => {
        window.location.href = 'page4.html';
    }, 600);
}

function playHeartSound() {
    const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_7e47dbff19.mp3?filename=heartbeat-110251.mp3');
    audio.play();
}
