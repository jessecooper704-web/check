// Placeholder song — replace with generator output
let currentSong = "Song Title - Artist Name";
document.getElementById("song-display").textContent = currentSong;

// Elements
const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likedList = document.getElementById("likedList");
const dislikedList = document.getElementById("dislikedList");

// Heart button actions
likeBtn.addEventListener("click", () => {
    addSongToList(currentSong, likedList);
});

dislikeBtn.addEventListener("click", () => {
    addSongToList(currentSong, dislikedList);
});

// Add song + fade animation
function addSongToList(song, listElement) {
    const li = document.createElement("li");
    li.textContent = song;
    listElement.appendChild(li);

    // Fade-in animation
    setTimeout(() => {
        li.style.opacity = "1";
    }, 10);
}
