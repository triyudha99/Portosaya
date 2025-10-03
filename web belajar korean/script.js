const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const aiBox = document.getElementById('ai-response');

sendBtn.addEventListener('click', async () => {
    const text = userInput.value.trim();
    if (!text) {
        aiBox.textContent = 'Silakan masukkan pesan terlebih dahulu';
        return;
    }

    aiBox.textContent = '.......';
    try {
        const response = await fetch('http://localhost:3001/api/ask', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ message: text })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        aiBox.textContent = data.reply;
        
    } catch (err) {
        console.error('Fetch Error:', err);
        aiBox.textContent = `Error: ${err.message}`;
        aiBox.style.color = 'red';
        setTimeout(() => aiBox.style.color = '', 3000);
    }
    
    userInput.value = '';
});

// Audio player sederhana
const audioFiles = [
    'audio/Beloved(chosic.com).mp3',
    'audio/Lights(chosic.com).mp3',
    'audio/ron-gelinas-chillout-lounge-where-will-i-go(chosic.com).mp3'
];
let currentAudio = 0;
let audio = new Audio(audioFiles[currentAudio]);

const playBtn = document.getElementById('play-audio');
const prevBtn = document.getElementById('prev-audio');
const nextBtn = document.getElementById('next-audio');

playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = '⏸️';
    } else {
        audio.pause();
        playBtn.textContent = '▶️';
    }
});

audio.addEventListener('ended', () => {
    playBtn.textContent = '▶️';
});

prevBtn.addEventListener('click', () => {
    audio.pause();
    currentAudio = (currentAudio - 1 + audioFiles.length) % audioFiles.length;
    audio = new Audio(audioFiles[currentAudio]);
    audio.play();
    playBtn.textContent = '⏸️';
});

nextBtn.addEventListener('click', () => {
    audio.pause();
    currentAudio = (currentAudio + 1) % audioFiles.length;
    audio = new Audio(audioFiles[currentAudio]);
    audio.play();
    playBtn.textContent = '⏸️';
});