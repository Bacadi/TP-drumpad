const keys = document.querySelectorAll(".key");
const audios = document.querySelectorAll("audio");

function playSound() {
    const appui = this.dataset.key;
    this.classList.add('playing');
    setTimeout(() => this.classList.remove('playing'), 150);

    //Selection et début de l'audio
    audios.forEach((audio) => {
        if (audio.dataset.key == appui) {
            audio.currentTime = 0;
            audio.play();
            
            
        }
    })
    return;
}

keys.forEach((key) => {
    key.addEventListener('click', playSound);
})

document.addEventListener('keydown', (k) => {
    keys.forEach((key) => {
        if(k.key.toUpperCase() === key.querySelector('kbd').textContent.trim().toUpperCase()){
            playSound.call(key);
        }
    })
    
})