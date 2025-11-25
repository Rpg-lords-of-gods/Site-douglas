    function moveButton() {
            const btn = document.getElementById('btnNo');
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 200 - 100;
    btn.style.transform = `translate(${x}px, ${y}px)`;
    btn.style.transition = 'all 0.3s ease';
        }

    function tryToRefuse() {
            const btn = document.getElementById('btnNo');
    btn.innerHTML = '😅 Tente o SIM!';
    moveButton();

            // Mensagem persuasiva
            setTimeout(() => {
        alert('Pense bem! Sera um rolezin muito especial... 💖');
            }, 500);
        }

    function acceptInvitation() {
            const celebration = document.getElementById('celebration');
    const contactInfo = document.getElementById('contactInfo');

    celebration.style.display = 'block';
    contactInfo.style.display = 'block';

    // Confetti effect
    for(let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '-50px';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            heart.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 5000);
        }, i * 100);
            }

    // Adicionar estilo para animação de queda
    const style = document.createElement('style');
    style.innerHTML = `
    @keyframes fall {
        to {
        transform: translateY(100vh) rotate(360deg);
    opacity: 0;
                    }
                }
    `;
    document.head.appendChild(style);
        }

    // Mensagem especial no console
    console.log('%c💌 Para Isabelli:', 'color: #ff6b6b; font-size: 16px; font-weight: bold;');
    console.log('%c"Espero que tenha gostado da surpresa! Você é incrível! 💖"', 'color: #4ecdc4; font-size: 14px;');

