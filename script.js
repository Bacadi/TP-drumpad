function playSound(keyCode) {
    let audio = document.querySelector('audio[data-key="' + keyCode + '"]')
    audio.currentTime = 0;
    audio.play()
    let key = document.querySelector('div[data-key="' + keyCode + '"]')
    key.classList.add("playing")
}

window.addEventListener("keydown", (e) => {
    playSound(e.keyCode)
})

let keys = document.querySelectorAll(".key")

for (const key of keys) {
    key.addEventListener('click', () => {
        let appui = key.dataset.key
        playSound(appui);
    })
    key.addEventListener("transitionend", (e) => {
        key.classList.remove("playing")
    })
}

//////
const simulateKey = (keyCode) => {
    const event = new KeyboardEvent('keydown', {
        keyCode,
        bubbles: true,
    });
    document.dispatchEvent(event);
}

const playBeat = (keyCode, delay) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            simulateKey(keyCode);
            resolve();
        }, delay)
    })
}
/////

function beatBox() {

    async function beat() {
        await playBeat(87, 500);
        await playBeat(87, 500);
        await playBeat(69, 200);
        await playBeat(87, 500);
        await playBeat(87, 500);
        await playBeat(69, 200);
        await playBeat(87, 500);
        await playBeat(87, 500);
        await playBeat(69, 200);
        await playBeat(87, 500);
        await playBeat(87, 500);
        await playBeat(69, 200);
        await playBeat(87, 500);
        await playBeat(87, 500);
        await playBeat(69, 200);
        await playBeat(87, 500);
        await playBeat(87, 500);
        await playBeat(69, 200);
    }

    return beat();
}

document.getElementById('sim-10').addEventListener('click', beatBox);

let recording = false;
let timer = 0;
let record = [];

function onKeyDown(e) {
    record.push({ keyCode: e.keyCode, time: Date.now() - timer });
    timer = Date.now();
    console.log(record);
}


document.getElementById('record').addEventListener('click', () => {
    recording = !recording
    document.getElementById('record').textContent = recording ? "Stop Record" : "Record Beat";

    if (recording) {
        record = [];
        timer = Date.now();
        window.addEventListener('keydown', onKeyDown);
    } else {
        window.removeEventListener('keydown', onKeyDown);
    }
});

document.getElementById('play').addEventListener('click', () => {

    async function beat() {
        for (const press of record) {
            await playBeat(press.keyCode, press.time);
        }
    }
    return beat();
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


