// Win2000 window dragging
let activeWindow = null;
let offsetX = 0, offsetY = 0;
let highestZ = 20;

function dragStart(e, id) {
    if (window.innerWidth <= 768) return;
    activeWindow = document.getElementById(id);
    highestZ++;
    activeWindow.style.zIndex = highestZ;
    offsetX = e.clientX - activeWindow.offsetLeft;
    offsetY = e.clientY - activeWindow.offsetTop;
}

document.addEventListener('mousemove', (e) => {
    if (!activeWindow) return;
    activeWindow.style.left = (e.clientX - offsetX) + 'px';
    activeWindow.style.top = (e.clientY - offsetY) + 'px';
});

document.addEventListener('mouseup', () => {
    activeWindow = null;
});

// Open / close windows
function openWindow(id) {
    const win = document.getElementById(id);
    win.style.display = 'block';
    highestZ++;
    win.style.zIndex = highestZ;
    document.getElementById('start-menu').style.display = 'none';
}

function closeWindow(id) {
    document.getElementById(id).style.display = 'none';
}

function toggleStartMenu() {
    const menu = document.getElementById('start-menu');
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

// Fake CD Player with Dess & Lost Girl references
const tracks = [
    {
        title: "[01] 02:25 - FIND_HER.MP3",
        sub: "Artist: Dess_Band_Demo",
        lyrics: "♪ <i>When you have a bat...</i><br>♪ <i>...everything looks like a ball.</i><span class='faded-memory'>(Smell of cinnamon on an old sweater. Tears wiped away with a sleeve.)</span>"
    },
    {
        title: "[02] 01:44 - Lost_Girl.ogg",
        sub: "Artist: ??? (Corrupted Track)",
        lyrics: "♪ <i>...even when she's not around, the melody still plays...</i><span class='faded-memory'>(Do you remember how to spell 'December'?)</span>"
    },
    {
        title: "[03] 03:18 - Helena_Cover.wav",
        sub: "Recorded on a garage cassette deck",
        lyrics: "♪ <i>Red electric guitar buzzing through a blown-out amp.</i><span class='faded-memory'>(Azzy yelling from upstairs that dinner is ready.)</span>"
    }
];

let currentTrack = 0;
let isPlaying = false;

function togglePlay() {
    isPlaying = !isPlaying;
    const btn = document.getElementById('play-btn');
    btn.textContent = isPlaying ? "❚❚ Pause" : "▶ Play";
}

function stopTrack() {
    isPlaying = false;
    document.getElementById('play-btn').textContent = "▶ Play";
}

function nextTrack() {
    currentTrack = (currentTrack + 1) % tracks.length;
    document.getElementById('track-time').textContent = tracks[currentTrack].title;
    document.querySelector('.cd-sub').textContent = tracks[currentTrack].sub;
    document.getElementById('lyrics-box').innerHTML = tracks[currentTrack].lyrics;
}

// Lost Memories viewer
const memories = [
    "[RECOVERED 42%]: The strings on the red guitar are snapped. There's a hockey sticker on the body. Nobody has touched it in years.",
    "[READ ERROR]: Spelling bee finals. Noelle froze in front of the mic when she heard the word 'D-E-C-E-M-B-E-R'. Memory locked.",
    "[SECTOR 1225 NOT FOUND]: Heavy iron doors at the southern edge of the woods. Inside, it's dark. Very dark. Someone is calling for help."
];

function showMemory(index) {
    const viewer = document.getElementById('memory-viewer');
    viewer.style.color = index === 2 ? "#ff5555" : "#cccccc";
    viewer.textContent = memories[index];
}

// Guestbook
function addGuestbookPost() {
    const input = document.getElementById('gb-input');
    const text = input.value.trim();
    if (!text) return;

    const container = document.getElementById('gb-entries');
    const post = document.createElement('div');
    post.className = 'gb-post';
    post.innerHTML = `<b>Visitor_200X:</b> ${escapeHTML(text)}`;
    container.appendChild(post);
    container.scrollTop = container.scrollHeight;
    input.value = '';
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag]));
}

// Weirdcore Glitch Effect (Bunker 1225)
function triggerGlitch() {
    document.body.classList.add('glitch-mode');
    const whispers = document.querySelectorAll('.bg-whispers span');
    whispers.forEach(w => {
        w.textContent = "WHERE IS DESS? // 1225 // SHE IS IN THE DARK";
        w.style.color = "rgba(255, 0, 0, 0.7)";
    });

    setTimeout(() => {
        document.body.classList.remove('glitch-mode');
    }, 650);
}

// Tray clock stuck at 12:25 with occasional glitch
setInterval(() => {
    const clock = document.getElementById('clock');
    clock.textContent = Math.random() > 0.85 ? "??:??" : "12:25";
}, 2000);
