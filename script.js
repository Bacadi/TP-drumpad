function playSound(keyCode) {
    let audio = document.querySelector('audio[data-key="' + keyCode + '"]')
    let key = document.querySelector('div[data-key="' + keyCode + '"]')
    if (!audio || !key) return

    audio.currentTime = 0;
    audio.play()
    key.classList.add("playing")
}

let keys = document.querySelectorAll(".key")
let recording = false;
let timer = 0;
let record = [];

function playBeat(keyCode, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            playSound(keyCode);
            resolve();
        }, delay)
    })
}

function handlePress(keyCode) {
    if (!document.querySelector('audio[data-key="' + keyCode + '"]')) return

    if (recording) {
        record.push({ keyCode, time: Date.now() - timer });
        timer = Date.now();
    }

    playSound(keyCode);
}

window.addEventListener("keydown", (e) => {
    handlePress(e.keyCode)
})

for (const key of keys) {
    key.addEventListener('click', () => {
        handlePress(key.dataset.key);
    })
    key.addEventListener("transitionend", () => {
        key.classList.remove("playing")
    })
}

function beatBox() {

    async function beat() {
        const sequence = [87, 87, 69, 87, 87, 69, 87, 87, 69, 87];
        for (const keyCode of sequence) {
            await playBeat(keyCode, keyCode === 69 ? 200 : 500);
        }
    }

    return beat();
}

document.getElementById('sim-10').addEventListener('click', beatBox);

document.getElementById('record').addEventListener('click', () => {
    recording = !recording;
    document.getElementById('record').textContent = recording ? "Stop Record" : "Record Beat";

    if (recording) {
        record = [];
        timer = Date.now();
    }
});

document.getElementById('play').addEventListener('click', () => {

    async function beat() {
        for (const press of record) {
            await playBeat(press.keyCode, press.time);
        }
    }
    beat();
})

let looping = false
document.getElementById('loop').addEventListener('click', () => {
    let loop = [];
    looping = !looping
    document.getElementById('loop').textContent = looping ? "Stop Loop" : "Loop Record";
    loop = record;

    async function beatrep() {
        while (looping && loop.length > 0) {
            for (const press of loop) {
                if (!looping) return;
                await playBeat(press.keyCode, press.time);
            }
        }
    }
    

    return beatrep();
})


