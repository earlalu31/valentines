// Step navigation
document.querySelectorAll('.next-btn').forEach(button => {
    button.addEventListener('click', function() {
        const nextStepId = this.getAttribute('data-next');
        showStep(nextStepId);
    });
});

function showStep(stepId) {
    // Hide all steps
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    // Show the target step
    document.getElementById(stepId).classList.add('active');
}

// Response handlers
document.getElementById('yes').addEventListener('click', function() {
    const response = document.getElementById('response');
    response.innerHTML = '<p>Yay! Happy Valentine\'s Day! I\'m so excited! 🎉💕<br>Let\'s make some amazing memories together!</p>';
    response.classList.add('show');
    // Add confetti effect
    createConfetti();
});

document.getElementById('no').addEventListener('click', function() {
    const response = document.getElementById('response');
    response.innerHTML = '<p>Haha, nice try! But since you\'re already my girlfriend,<br>you\'re stuck with me as your Valentine! 😜💕<br>Let\'s do something crazy fun today!</p>';
    response.classList.add('show');
    // Maybe a different effect, but keep confetti for fun
    createConfetti();
});

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Add confetti styles dynamically
const style = document.createElement('style');
style.textContent = `
    .confetti {
        position: absolute;
        width: 10px;
        height: 10px;
        top: -10px;
        animation: fall 3s linear forwards;
    }
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(720deg);
        }
    }
`;
document.head.appendChild(style);