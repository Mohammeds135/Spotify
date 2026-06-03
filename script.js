// script.js – SPA Logic and Audio Manager for Spotify Clone

// --- MOCK DATABASE ---
const tracks = [
    {
        id: "t1",
        title: "En Vennilave",
        artist: "Unknown Artist",
        album: "Singles",
        dateAdded: "2 days ago",
        duration: "0:00", // Will update on load
        coverUrl: "https://picsum.photos/150/150?random=1",
        audioUrl: "https://res.cloudinary.com/dnmnjg6wu/video/upload/q_auto/f_auto/v1780474519/En-Vennilave_ofhu8x.mp3"
    },
    {
        id: "t2",
        title: "Yathe Yathe",
        artist: "Unknown Artist",
        album: "Singles",
        dateAdded: "1 week ago",
        duration: "0:00",
        coverUrl: "https://picsum.photos/150/150?random=2",
        audioUrl: "https://res.cloudinary.com/dnmnjg6wu/video/upload/q_auto/f_auto/v1780474514/Yathe-Yathe_ewltqn.mp3"
    },
    {
        id: "t3",
        title: "Chikitu",
        artist: "Unknown Artist",
        album: "Singles",
        dateAdded: "1 week ago",
        duration: "0:00",
        coverUrl: "https://picsum.photos/150/150?random=3",
        audioUrl: "https://res.cloudinary.com/dnmnjg6wu/video/upload/q_auto/f_auto/v1780474510/Chikitu_uznji3.mp3"
    },
    {
        id: "t4",
        title: "Otha Sollaala",
        artist: "Unknown Artist",
        album: "Singles",
        dateAdded: "2 weeks ago",
        duration: "0:00",
        coverUrl: "https://picsum.photos/150/150?random=4",
        audioUrl: "https://res.cloudinary.com/dnmnjg6wu/video/upload/q_auto/f_auto/v1780474510/Otha-Sollaala_vyqcdu.mp3"
    },
    {
        id: "t5",
        title: "Coolie Disco",
        artist: "Unknown Artist",
        album: "Singles",
        dateAdded: "3 weeks ago",
        duration: "0:00",
        coverUrl: "https://picsum.photos/150/150?random=5",
        audioUrl: "https://res.cloudinary.com/dnmnjg6wu/video/upload/q_auto/f_auto/v1780474509/Coolie_Disco_hcwxnj.mp3"
    },
    {
        id: "t6",
        title: "Arasan Theme",
        artist: "Unknown Artist",
        album: "Singles",
        dateAdded: "3 weeks ago",
        duration: "0:00",
        coverUrl: "https://picsum.photos/150/150?random=6",
        audioUrl: "https://res.cloudinary.com/dnmnjg6wu/video/upload/q_auto/f_auto/v1780474508/Arasan-Theme-MassTamilan.dev_me4bre.mp3"
    },
    {
        id: "t7",
        title: "Chikitu Vibe",
        artist: "Unknown Artist",
        album: "Singles",
        dateAdded: "1 month ago",
        duration: "0:00",
        coverUrl: "https://picsum.photos/150/150?random=7",
        audioUrl: "https://res.cloudinary.com/dnmnjg6wu/video/upload/q_auto/f_auto/v1780474507/Chikitu-Vibe-MassTamilan.dev_bkqka3.mp3"
    },
    {
        id: "t8",
        title: "Pavazha Malli",
        artist: "Unknown Artist",
        album: "Singles",
        dateAdded: "1 month ago",
        duration: "0:00",
        coverUrl: "https://picsum.photos/150/150?random=8",
        audioUrl: "https://res.cloudinary.com/dnmnjg6wu/video/upload/q_auto/f_auto/v1780460856/Pavazha_Malli_ty6op1.mp3"
    }
];

const playlists = [
    { id: "p1", title: "Liked Songs", trackIds: ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8"] },
    { id: "p2", title: "Discover Weekly", trackIds: ["t2", "t4", "t6", "t8"] },
    { id: "p3", title: "Daily Mix 1", trackIds: ["t1", "t3", "t5", "t7"] }
];

// --- APP STATE ---
let currentTrackIndex = -1;
let currentPlaylist = []; // Array of track objects
let isPlaying = false;
let currentView = "home-view";

// --- DOM ELEMENTS ---
// Auth Elements
const authModal = document.getElementById('auth-modal');
const closeAuthModalBtn = document.getElementById('close-auth-modal');
const navSignupBtn = document.getElementById('nav-signup-btn');
const navLoginBtn = document.getElementById('nav-login-btn');
const loginFormContainer = document.getElementById('login-form-container');
const signupFormContainer = document.getElementById('signup-form-container');
const goToSignup = document.getElementById('go-to-signup');
const goToLogin = document.getElementById('go-to-login');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const loggedOutState = document.getElementById('logged-out-state');
const loggedInState = document.getElementById('logged-in-state');
const currentUsername = document.getElementById('current-username');
const profileMenuBtn = document.getElementById('profile-menu-btn');

let currentUser = null;

const audio = document.getElementById('audio-player');
const mainPlayPauseBtn = document.getElementById('main-play-pause');
const mainPlayPauseIcon = mainPlayPauseBtn.querySelector('i');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

// Player Bar UI
const npArt = document.getElementById('np-art');
const npTitle = document.getElementById('np-title');
const npArtist = document.getElementById('np-artist');
const npHeart = document.getElementById('np-heart');
const progressBar = document.getElementById('progress');
const progressFill = document.getElementById('progress-fill');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeBar = document.getElementById('volume');
const volumeFill = document.getElementById('volume-fill');

// SPA Views
const viewContainers = document.querySelectorAll('.view-container');
const navItems = document.querySelectorAll('.nav-item');

// Containers for Dynamic Rendering
const recentGridContainer = document.getElementById('recent-grid-container');
const madeForYouGrid = document.getElementById('made-for-you-grid');
const libraryGrid = document.getElementById('library-grid');
const sidebarPlaylists = document.getElementById('sidebar-playlists');
const tracklistBody = document.getElementById('tracklist-body');
const playlistTitleEl = document.getElementById('playlist-title');
const playlistCountEl = document.getElementById('playlist-count');
const playlistCoverEl = document.getElementById('playlist-cover');
const playlistPlayBtn = document.getElementById('playlist-play-btn');

// --- INITIALIZATION ---
function init() {
    renderSidebarPlaylists();
    renderHomeCards();
    renderLibraryCards();
    
    // Default playlist for startup
    currentPlaylist = tracks; 
    
    // Event listeners
    setupNavigation();
    setupPlayerControls();
    setupAuth();
}

// --- ROUTING / SPA LOGIC ---
function setupNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Update active state in sidebar
            document.querySelectorAll('.nav-item, .sidebar-playlists li').forEach(el => el.classList.remove('active'));
            item.classList.add('active');

            const targetView = item.getAttribute('data-target');
            if (targetView) {
                switchView(targetView);
            }
            
            // Handle Playlist view specific logic
            if (targetView === 'playlist-view') {
                const playlistId = item.getAttribute('data-playlist');
                loadPlaylistView(playlistId);
            }
        });
    });
}

function switchView(viewId) {
    viewContainers.forEach(container => {
        if (container.id === viewId) {
            container.classList.add('active-view');
        } else {
            container.classList.remove('active-view');
        }
    });
    currentView = viewId;
}

// --- DYNAMIC RENDERING ---
function renderSidebarPlaylists() {
    sidebarPlaylists.innerHTML = '';
    playlists.forEach(pl => {
        const li = document.createElement('li');
        li.textContent = pl.title;
        li.addEventListener('click', () => {
            document.querySelectorAll('.nav-item, .sidebar-playlists li').forEach(el => el.classList.remove('active'));
            li.classList.add('active');
            switchView('playlist-view');
            loadPlaylistView(pl.id);
        });
        sidebarPlaylists.appendChild(li);
    });
}

function renderHomeCards() {
    // Render Recent
    recentGridContainer.innerHTML = '';
    tracks.slice(0, 4).forEach((track, index) => {
        const card = document.createElement('div');
        card.className = 'recent-card';
        card.innerHTML = `
            <img src="${track.coverUrl}" alt="Cover">
            <span>${track.title}</span>
            <div class="play-btn-small" data-index="${index}"><i class="fas fa-play"></i></div>
        `;
        card.addEventListener('click', () => {
            currentPlaylist = tracks;
            playTrack(index);
        });
        recentGridContainer.appendChild(card);
    });

    // Render Made For You
    madeForYouGrid.innerHTML = '';
    tracks.forEach((track, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${track.coverUrl}" alt="Cover">
            <h4>${track.title}</h4>
            <p>${track.artist}</p>
            <div class="play-btn-large" data-index="${index}"><i class="fas fa-play"></i></div>
        `;
        card.addEventListener('click', () => {
            currentPlaylist = tracks;
            playTrack(index);
        });
        madeForYouGrid.appendChild(card);
    });
}

function renderLibraryCards() {
    libraryGrid.innerHTML = '';
    playlists.forEach(pl => {
        const card = document.createElement('div');
        card.className = 'card';
        // Just use random cover for playlists for now
        const randId = Math.floor(Math.random() * 10) + 1;
        card.innerHTML = `
            <img src="https://picsum.photos/150/150?random=${randId}" alt="Cover">
            <h4>${pl.title}</h4>
            <p>By User</p>
            <div class="play-btn-large"><i class="fas fa-play"></i></div>
        `;
        card.addEventListener('click', () => {
            switchView('playlist-view');
            loadPlaylistView(pl.id);
        });
        libraryGrid.appendChild(card);
    });
}

function loadPlaylistView(playlistId) {
    let pl;
    if (playlistId === 'liked') {
        pl = playlists[0];
    } else {
        pl = playlists.find(p => p.id === playlistId) || playlists[0];
    }

    playlistTitleEl.textContent = pl.title;
    playlistCountEl.textContent = `${pl.trackIds.length} songs`;
    // Update playlist queue to this specific playlist
    currentPlaylist = pl.trackIds.map(tid => tracks.find(t => t.id === tid));

    // Render Tracklist
    tracklistBody.innerHTML = '';
    currentPlaylist.forEach((track, index) => {
        const row = document.createElement('div');
        row.className = 'track-row';
        if (currentTrackIndex === index && isPlaying) row.classList.add('playing');
        
        row.innerHTML = `
            <div class="col-index">
                <span class="col-index-num">${index + 1}</span>
                <button class="play-track-btn"><i class="fas ${currentTrackIndex === index && isPlaying ? 'fa-pause' : 'fa-play'}"></i></button>
            </div>
            <div class="col-title track-info-col">
                <img src="${track.coverUrl}" alt="Cover">
                <div class="track-text">
                    <span class="track-title">${track.title}</span>
                    <span class="track-artist">${track.artist}</span>
                </div>
            </div>
            <div class="col-album">${track.album}</div>
            <div class="col-date">${track.dateAdded}</div>
            <div class="col-duration">${track.duration}</div>
        `;

        row.addEventListener('click', () => {
            if (currentTrackIndex === index) {
                togglePlay();
            } else {
                playTrack(index);
            }
        });
        tracklistBody.appendChild(row);
    });
    
    // Hook up large playlist play button
    playlistPlayBtn.onclick = () => {
        if(currentPlaylist.length > 0) playTrack(0);
    };
}


// --- AUDIO PLAYER LOGIC ---
function playTrack(index) {
    if (index < 0 || index >= currentPlaylist.length) return;
    
    const track = currentPlaylist[index];
    currentTrackIndex = index;
    
    // Update Audio Element
    audio.src = track.audioUrl;
    
    // Update Player UI
    npArt.src = track.coverUrl;
    npArt.style.display = 'block';
    npTitle.textContent = track.title;
    npArtist.textContent = track.artist;
    npHeart.style.display = 'block';
    
    // Play
    audio.play();
    isPlaying = true;
    updateGlobalPlayState();
    
    // Re-render tracklist if in playlist view to show active row
    if(currentView === 'playlist-view') {
        // Simple re-render to update active classes
        // (In a real app, just toggle classes, but re-render is fine for this demo)
        // Find current playlist ID based on title to reload
        const pl = playlists.find(p => p.title === playlistTitleEl.textContent) || playlists[0];
        loadPlaylistView(pl.id);
    }
}

function togglePlay() {
    if(currentTrackIndex === -1 && currentPlaylist.length > 0) {
        // Nothing playing, play first song
        playTrack(0);
        return;
    }
    
    if (audio.paused) {
        audio.play();
        isPlaying = true;
    } else {
        audio.pause();
        isPlaying = false;
    }
    updateGlobalPlayState();
    
    if(currentView === 'playlist-view') {
        const pl = playlists.find(p => p.title === playlistTitleEl.textContent) || playlists[0];
        loadPlaylistView(pl.id);
    }
}

function updateGlobalPlayState() {
    if (isPlaying) {
        mainPlayPauseIcon.classList.remove('fa-play-circle');
        mainPlayPauseIcon.classList.add('fa-pause-circle');
    } else {
        mainPlayPauseIcon.classList.remove('fa-pause-circle');
        mainPlayPauseIcon.classList.add('fa-play-circle');
    }
}

function playNext() {
    let nextIndex = currentTrackIndex + 1;
    if (nextIndex >= currentPlaylist.length) nextIndex = 0; // Loop
    playTrack(nextIndex);
}

function playPrev() {
    // If past 3 seconds, just restart song
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    let prevIndex = currentTrackIndex - 1;
    if (prevIndex < 0) prevIndex = currentPlaylist.length - 1; // Loop to end
    playTrack(prevIndex);
}

function setupPlayerControls() {
    mainPlayPauseBtn.addEventListener('click', togglePlay);
    nextBtn.addEventListener('click', playNext);
    prevBtn.addEventListener('click', playPrev);
    
    // Progress
    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            const percent = (audio.currentTime / audio.duration) * 100;
            progressBar.value = percent;
            progressFill.style.width = `${percent}%`;
            currentTimeEl.textContent = formatTime(audio.currentTime);
            
            // Also update duration if it wasn't loaded (some free mp3s take a bit)
            durationEl.textContent = formatTime(audio.duration);
            
            // Update the mock data duration for the UI
            if (currentPlaylist[currentTrackIndex].duration === "0:00") {
                 currentPlaylist[currentTrackIndex].duration = formatTime(audio.duration);
            }
        }
    });

    progressBar.addEventListener('input', (e) => {
        const percent = e.target.value;
        progressFill.style.width = `${percent}%`;
        audio.currentTime = (percent / 100) * audio.duration;
    });

    audio.addEventListener('ended', () => {
        playNext();
    });

    // Volume
    volumeBar.addEventListener('input', (e) => {
        const vol = e.target.value;
        audio.volume = vol;
        volumeFill.style.width = `${vol * 100}%`;
    });
    volumeFill.style.width = `${audio.volume * 100}%`;
    
    // Heart toggle
    npHeart.addEventListener('click', () => {
        npHeart.classList.toggle('active');
        const icon = npHeart.querySelector('i');
        if(npHeart.classList.contains('active')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
        }
    });
}

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Start App
init();

// --- AUTH LOGIC ---
function setupAuth() {
    navSignupBtn.addEventListener('click', () => openModal('signup'));
    navLoginBtn.addEventListener('click', () => openModal('login'));
    
    closeAuthModalBtn.addEventListener('click', () => {
        authModal.style.display = 'none';
    });

    goToSignup.addEventListener('click', () => {
        loginFormContainer.style.display = 'none';
        signupFormContainer.style.display = 'block';
    });

    goToLogin.addEventListener('click', () => {
        signupFormContainer.style.display = 'none';
        loginFormContainer.style.display = 'block';
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        loginUser(username);
    });

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('signup-username').value;
        loginUser(username); // Mock sign up = instant log in
    });
    
    profileMenuBtn.addEventListener('click', () => {
        // Simple mock logout for demo purposes
        if(confirm('Do you want to log out?')) {
            logoutUser();
        }
    });

    // Check localStorage
    const savedUser = localStorage.getItem('spotifyCloneUser');
    if (savedUser) {
        loginUser(savedUser, false);
    }
}

function openModal(type) {
    authModal.style.display = 'flex';
    if (type === 'signup') {
        loginFormContainer.style.display = 'none';
        signupFormContainer.style.display = 'block';
    } else {
        signupFormContainer.style.display = 'none';
        loginFormContainer.style.display = 'block';
    }
}

function loginUser(username, showModalToggle = true) {
    currentUser = username;
    localStorage.setItem('spotifyCloneUser', username);
    
    currentUsername.textContent = username;
    loggedOutState.style.display = 'none';
    loggedInState.style.display = 'flex';
    
    if (showModalToggle) {
        authModal.style.display = 'none';
    }
    
    // reset forms
    loginForm.reset();
    signupForm.reset();
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('spotifyCloneUser');
    
    loggedOutState.style.display = 'flex';
    loggedInState.style.display = 'none';
}
