const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const currentTimeEl = document.getElementById("current");
const durationEl = document.getElementById("duration");
const playlistEl = document.getElementById("playlist");

let isPlaying = false;
let songIndex = 0;

const songs = [
    { name: "song1.mp3", title: "Dreams", artist: "Unknown" },
    { name: "song2.mp3", title: "Night Ride", artist: "DJ Beats" },
    { name: "song3.mp3", title: "Chill Vibes", artist: "LoFi Artist" },
    { name: "song4.mp3", title: "Chill Vibes", artist: "LoFi Artist" }
];

// Load song
function loadSong(index) {
    const song = songs[index];
    audio.src = `songs/${song.name}`;
    title.innerText = song.title;
    artist.innerText = song.artist;

    document.querySelectorAll("#playlist li").forEach((li, i) => {
        li.classList.toggle("active", i === index);
    });
}

// Play / Pause
function playPause() {
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
    } else {
        audio.play();
        isPlaying = true;
    }
}

// Next / Prev
function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songIndex);
    audio.play();
}

function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songIndex);
    audio.play();
}

// Progress
audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;

    let curMin = Math.floor(audio.currentTime / 60);
    let curSec = Math.floor(audio.currentTime % 60);
    let durMin = Math.floor(audio.duration / 60);
    let durSec = Math.floor(audio.duration % 60);

    currentTimeEl.innerText = `${curMin}:${curSec < 10 ? "0"+curSec : curSec}`;
    durationEl.innerText = `${durMin}:${durSec < 10 ? "0"+durSec : durSec}`;
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

// Autoplay
audio.addEventListener("ended", nextSong);

// Playlist
songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.innerText = song.title;
    li.onclick = () => {
        songIndex = index;
        loadSong(songIndex);
        audio.play();
    };
    playlistEl.appendChild(li);
});

loadSong(songIndex);
