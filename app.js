/**
 * Spotify Web Player Clone - Main Application Script
 * Powered by HTML5 Audio API & Modern Vanilla JavaScript
 */

// -----------------------------------------------------------------------------
// TRACK CATALOG WITH PROVIDED CLOUDINARY AUDIO URLS
// -----------------------------------------------------------------------------
const SONGS_DATA = [
  {
    id: 1,
    title: "Jailer 2 Theme",
    artist: "Anirudh Ravichander",
    album: "Jailer 2 (Original Soundtrack)",
    dateAdded: "2 days ago",
    duration: "2:45",
    src: "https://res.cloudinary.com/bav1pamd/video/upload/v1794979421/Jailer_2_Theme.mp3",
    cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
    color: "#8B0000",
    listeners: "24,819,410",
    bio: "Anirudh Ravichander is an Indian music composer and playback singer. Known as the rockstar of modern Indian film scoring, with record-breaking blockbusters like Jailer, Leo, and Vikram.",
    lyrics: [
      "Massive brass horns echo across the horizon...",
      "The relentless rhythm of justice begins.",
      "Tiger Muthuvel Pandian is back in action.",
      "Bass hits drop with thunderous intensity!",
      "Anirudh's signature electric guitar riff takes over.",
      "Hear the war cry rising through the stadium.",
      "The legend continues... Jailer 2!"
    ]
  },
  {
    id: 2,
    title: "Hukum - Reloaded",
    artist: "Anirudh Ravichander, Super Subu",
    album: "Jailer (Extended Edition)",
    dateAdded: "3 days ago",
    duration: "3:28",
    src: "https://res.cloudinary.com/bav1pamd/video/upload/v1794979403/Hukum_Reloaded.mp3",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80",
    color: "#B8860B",
    listeners: "24,819,410",
    bio: "The roaring anthem dedicated to Superstar Rajinikanth, featuring hard-hitting brass, 808 subs, and mass chants that dominated charts across the globe.",
    lyrics: [
      "Hukum... Tiger ka Hukum!",
      "Alappara kelapparom, thara local sambavam!",
      "Kodi parakkudhu, talaivar varugaiyil!",
      "Singathoda kootathukku raniyum illa, rajavum illa...",
      "Naan thaan da kootathoda thalaivan!",
      "Hukum... Tiger ka Hukum!"
    ]
  },
  {
    id: 3,
    title: "Dileep Theme (Instrumental)",
    artist: "Gopi Sundar",
    album: "Hero Instrumentals",
    dateAdded: "5 days ago",
    duration: "2:15",
    src: "https://res.cloudinary.com/bav1pamd/video/upload/v1794979395/Dileep_Theme_Instrumental.mp3",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80",
    color: "#1F3A60",
    listeners: "9,120,530",
    bio: "Gopi Sundar is an Indian music director, programmer, and singer who has scored soundtracks for over 100 films with memorable elevation motifs.",
    lyrics: [
      "[Dynamic Horn Section Intro]",
      "[Staccato Strings building anticipation]",
      "[Percussion cadence rises]",
      "[Hero elevation theme erupts]",
      "[Acoustic guitar groove breakdown]",
      "[Grand finale brass crescendo]"
    ]
  },
  {
    id: 4,
    title: "Dil Haareya",
    artist: "Arijit Singh, Mithoon",
    album: "Soulful Acoustic",
    dateAdded: "1 week ago",
    duration: "4:12",
    src: "https://res.cloudinary.com/bav1pamd/video/upload/v1794979325/Dil_Haareya.mp3",
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&auto=format&fit=crop&q=80",
    color: "#5E2563",
    listeners: "42,390,100",
    bio: "Arijit Singh is widely regarded as the voice of a generation, celebrated for timeless romantic ballads and acoustic intimacy.",
    lyrics: [
      "Tere bina jeena lage ajeeb sa...",
      "Khwabon mein bhi chehra tera qareeb sa.",
      "Dil haareya re, tujhpe main haareya...",
      "Saari duniya se ab toh kinaara kiya.",
      "Haan tujhko hi maana apna jahaan,",
      "Dil haareya re... dil haareya."
    ]
  },
  {
    id: 5,
    title: "Bindaas",
    artist: "Vishal Dadlani, Shekhar Ravjiani",
    album: "Party Anthems",
    dateAdded: "2 weeks ago",
    duration: "3:40",
    src: "https://res.cloudinary.com/bav1pamd/video/upload/v1794979243/Bindaas.mp3",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80",
    color: "#D81B60",
    listeners: "15,800,240",
    bio: "Dynamic music duo Vishal & Shekhar have delivered some of Bollywood's biggest dance floor smashes and energetic club anthems.",
    lyrics: [
      "Raat hai baaki, baat hai baaki...",
      "Hawaon mein ghul rahi nayi aashiqui!",
      "Jeene ka nasha, khulke muskura,",
      "Bindaas hoke tu jhoom ja zara!",
      "Bass drop! Everybody on the floor!",
      "Bindaas... Bindaas!"
    ]
  },
  {
    id: 6,
    title: "Bindaas x Hukum Theme",
    artist: "DJ Mashup Edition, Anirudh",
    album: "High Voltage Mashups",
    dateAdded: "3 weeks ago",
    duration: "3:10",
    src: "https://res.cloudinary.com/bav1pamd/video/upload/v1794978940/Bindaas_x_Hukum_Theme.mp3",
    cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80",
    color: "#E65100",
    listeners: "18,400,000",
    bio: "An electrifying club fusion that blends Bollywood synth grooves with Anirudh's earth-shaking cinematic brass hooks.",
    lyrics: [
      "[Hybrid Synth Beat Intro]",
      "Hukum meets Bindaas groove!",
      "Feel the tempo accelerating...",
      "Drop the bass! 3, 2, 1, GO!",
      "[Club synth hooks and roaring horns blend]",
      "Massive festival drop resonance!"
    ]
  },
  {
    id: 7,
    title: "Ala Bolelo",
    artist: "Santhosh Narayanan, Folk Band",
    album: "Desi Roots",
    dateAdded: "1 month ago",
    duration: "3:05",
    src: "https://res.cloudinary.com/bav1pamd/video/upload/v1794978721/Ala_Bolelo.mp3",
    cover: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&auto=format&fit=crop&q=80",
    color: "#00695C",
    listeners: "8,950,300",
    bio: "Santhosh Narayanan is an innovative Indian composer known for incorporating indie folk instruments, authentic street acoustics, and heavy rhythmics.",
    lyrics: [
      "Ala bolelo, gaana padelo!",
      "Ooru muzhukka kekkattum namma thiruvizha!",
      "Kottu mela kottu vechu thulludhu manasu,",
      "Dappangkuthu beat-la aadu nalla ezhundhu!",
      "Ala bolelo... Ala bolelo!"
    ]
  }
];

// -----------------------------------------------------------------------------
// GENRES FOR SEARCH VIEW
// -----------------------------------------------------------------------------
const GENRE_CARDS = [
  { title: "Podcasts", color: "#E13300", img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=200&auto=format&fit=crop&q=80" },
  { title: "Made For You", color: "#1E3264", img: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=200&auto=format&fit=crop&q=80" },
  { title: "Charts", color: "#8D67AB", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&auto=format&fit=crop&q=80" },
  { title: "New Releases", color: "#E8115B", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200&auto=format&fit=crop&q=80" },
  { title: "Discover", color: "#8c1932", img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&auto=format&fit=crop&q=80" },
  { title: "Live Events", color: "#7358FF", img: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=200&auto=format&fit=crop&q=80" },
  { title: "Tamil Hits", color: "#B8860B", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=200&auto=format&fit=crop&q=80" },
  { title: "Bollywood", color: "#D81B60", img: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=200&auto=format&fit=crop&q=80" },
  { title: "Chill & Acoustic", color: "#00695C", img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=200&auto=format&fit=crop&q=80" },
  { title: "Electronic / Dance", color: "#E65100", img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=200&auto=format&fit=crop&q=80" }
];

// -----------------------------------------------------------------------------
// APPLICATION STATE
// -----------------------------------------------------------------------------
const state = {
  currentIndex: 0,
  isPlaying: false,
  isShuffle: false,
  repeatMode: 0, // 0 = off, 1 = repeat all, 2 = repeat one
  shuffledQueue: [],
  likedSongs: new Set(JSON.stringify(localStorage.getItem('spotify_liked_tracks')) ? JSON.parse(localStorage.getItem('spotify_liked_tracks') || '[]') : [1, 2]),
  currentView: 'home',
  rightPanelOpen: true,
  rightPanelTab: 'now-playing', // 'now-playing' or 'queue'
  lyricsOpen: false,
  volume: 0.8,
  isMuted: false,
  previousVolume: 0.8,
  isScrubbing: false
};

// -----------------------------------------------------------------------------
// DOM ELEMENTS
// -----------------------------------------------------------------------------
const audio = document.getElementById('main-audio');

// Navigation & Views
const navHome = document.getElementById('nav-home');
const navSearch = document.getElementById('nav-search');
const logoBtn = document.getElementById('logo-btn');
const viewHome = document.getElementById('view-home');
const viewSearch = document.getElementById('view-search');
const viewLiked = document.getElementById('view-liked');
const lyricsOverlay = document.getElementById('lyrics-overlay');
const btnCloseLyrics = document.getElementById('btn-close-lyrics');
const lyricsLinesBox = document.getElementById('lyrics-lines-box');
const libLikedSongs = document.getElementById('lib-liked-songs');
const libMainPlaylist = document.getElementById('lib-main-playlist');
const likedCountBadge = document.getElementById('liked-count-badge');
const likedSongsStat = document.getElementById('liked-songs-stat');
const ambientBackdrop = document.getElementById('ambient-backdrop');
const greetingTitle = document.getElementById('greeting-title');

// Search Inputs
const headerSearchContainer = document.getElementById('header-search-container');
const globalSearchInput = document.getElementById('global-search-input');
const btnClearSearch = document.getElementById('btn-clear-search');
const searchResultsContainer = document.getElementById('search-results-container');
const searchTopResult = document.getElementById('search-top-result');
const searchSongsList = document.getElementById('search-songs-list');
const genreCardsGrid = document.getElementById('genre-cards-grid');

// Grids & Tables
const quickAccessGrid = document.getElementById('quick-access-grid');
const featuredCardsGrid = document.getElementById('featured-cards-grid');
const tracklistBody = document.getElementById('tracklist-body');
const likedTracklistBody = document.getElementById('liked-tracklist-body');
const artistsGrid = document.getElementById('artists-grid');

// Player Bar Controls
const btnPlayPause = document.getElementById('btn-play-pause');
const iconPlay = btnPlayPause.querySelector('.icon-play');
const iconPause = btnPlayPause.querySelector('.icon-pause');
const btnNext = document.getElementById('btn-next');
const btnPrev = document.getElementById('btn-prev');
const btnShuffle = document.getElementById('btn-shuffle');
const btnRepeat = document.getElementById('btn-repeat');
const repeatOneIndicator = document.getElementById('repeat-one-indicator');
const progressWrapper = document.getElementById('progress-wrapper');
const progressFill = document.getElementById('progress-fill');
const progressHandle = document.getElementById('progress-handle');
const timeCurrent = document.getElementById('time-current');
const timeTotal = document.getElementById('time-total');

// Player Left Info
const playerThumb = document.getElementById('player-thumb');
const playerThumbBtn = document.getElementById('player-thumb-btn');
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');
const playerHeart = document.getElementById('player-heart');

// Player Right Utilities
const btnNowPlayingPanel = document.getElementById('btn-now-playing-panel');
const btnLyricsToggle = document.getElementById('btn-lyrics-toggle');
const btnQueueToggle = document.getElementById('btn-queue-toggle');
const btnVolumeIcon = document.getElementById('btn-volume-icon');
const volHigh = btnVolumeIcon.querySelector('.vol-high');
const volMuted = btnVolumeIcon.querySelector('.vol-muted');
const volumeWrapper = document.getElementById('volume-wrapper');
const volumeFill = document.getElementById('volume-fill');
const volumeHandle = document.getElementById('volume-handle');
const btnFullscreen = document.getElementById('btn-fullscreen');

// Right Side Panel
const rightPanel = document.getElementById('right-panel');
const btnCloseRightPanel = document.getElementById('btn-close-right-panel');
const rightPanelHeading = document.getElementById('right-panel-heading');
const nowPlayingPanelContent = document.getElementById('now-playing-panel-content');
const queuePanelContent = document.getElementById('queue-panel-content');
const rightPanelArt = document.getElementById('right-panel-art');
const rightPanelTitle = document.getElementById('right-panel-title');
const rightPanelArtist = document.getElementById('right-panel-artist');
const rightPanelHeart = document.getElementById('right-panel-heart');
const artistCardName = document.getElementById('artist-card-name');
const artistCardListeners = document.getElementById('artist-card-listeners');
const artistCardBio = document.getElementById('artist-card-bio');
const artistCardBg = document.getElementById('artist-card-bg');
const nextQueueItem = document.getElementById('next-queue-item');
const queueNowPlayingRow = document.getElementById('queue-now-playing-row');
const queueListItems = document.getElementById('queue-list-items');
const btnOpenQueueTab = document.getElementById('btn-open-queue-tab');

// Toast Element
const toastMessage = document.getElementById('toast-message');

// Hero buttons
const heroPlayBtn = document.getElementById('hero-play-btn');
const btnFollowPlaylist = document.getElementById('btn-follow-playlist');
const btnPlayLiked = document.getElementById('btn-play-liked');

// -----------------------------------------------------------------------------
// INITIALIZATION
// -----------------------------------------------------------------------------
function init() {
  updateGreeting();
  renderQuickAccessGrid();
  renderFeaturedCards();
  renderTracklistTable();
  renderArtistsGrid();
  renderGenreCards();
  updateLikedBadges();
  
  // Set initial track
  loadSong(state.currentIndex, false);

  // Set audio volume
  audio.volume = state.volume;
  updateVolumeUI(state.volume);

  // Setup Event Listeners
  attachEventListeners();
}

// -----------------------------------------------------------------------------
// GREETING LOGIC
// -----------------------------------------------------------------------------
function updateGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) {
    greetingTitle.textContent = "Good morning";
  } else if (hour < 18) {
    greetingTitle.textContent = "Good afternoon";
  } else {
    greetingTitle.textContent = "Good evening";
  }
}

// -----------------------------------------------------------------------------
// AUDIO PLAYER CONTROLLER
// -----------------------------------------------------------------------------

function loadSong(index, autoPlay = true) {
  if (index < 0) index = SONGS_DATA.length - 1;
  if (index >= SONGS_DATA.length) index = 0;

  state.currentIndex = index;
  const song = SONGS_DATA[index];

  // Set audio source
  audio.src = song.src;
  audio.load();

  // Update UI Elements
  playerTitle.textContent = song.title;
  playerArtist.textContent = song.artist;
  playerThumb.src = song.cover;
  rightPanelArt.src = song.cover;
  rightPanelTitle.textContent = song.title;
  rightPanelArtist.textContent = song.artist;
  artistCardName.textContent = song.artist;
  artistCardListeners.textContent = `${song.listeners} monthly listeners`;
  artistCardBio.textContent = song.bio;
  artistCardBg.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url('${song.cover}')`;

  // Update Dynamic Color
  updateAmbientColor(song.color);

  // Update Liked status on player bar & right panel
  const isLiked = state.likedSongs.has(song.id);
  playerHeart.classList.toggle('liked', isLiked);
  rightPanelHeart.classList.toggle('liked', isLiked);

  // Update Active rows & cards
  updateActiveSongVisuals();

  // Update Next in Queue Preview
  updateQueuePreview();

  // Update Lyrics
  renderLyrics(song);

  // Progress reset
  progressFill.style.width = '0%';
  progressHandle.style.left = '0%';
  timeCurrent.textContent = '0:00';
  timeTotal.textContent = song.duration || '0:00';

  if (autoPlay) {
    playAudio();
  }
}

function playAudio() {
  audio.play().then(() => {
    state.isPlaying = true;
    updatePlayPauseUI(true);
  }).catch((err) => {
    console.warn("Autoplay blocked or playback error:", err);
    state.isPlaying = false;
    updatePlayPauseUI(false);
  });
}

function pauseAudio() {
  audio.pause();
  state.isPlaying = false;
  updatePlayPauseUI(false);
}

function togglePlayPause() {
  if (state.isPlaying) {
    pauseAudio();
  } else {
    playAudio();
  }
}

function updatePlayPauseUI(isPlaying) {
  if (isPlaying) {
    iconPlay.style.display = 'none';
    iconPause.style.display = 'block';
    btnPlayPause.title = "Pause";
  } else {
    iconPlay.style.display = 'block';
    iconPause.style.display = 'none';
    btnPlayPause.title = "Play";
  }

  // Update equalizer animations in table rows
  document.querySelectorAll('.track-row').forEach(row => {
    const idx = parseInt(row.getAttribute('data-index'), 10);
    if (idx === state.currentIndex && isPlaying) {
      row.classList.add('playing');
    } else {
      row.classList.remove('playing');
    }
  });

  // Update card buttons
  document.querySelectorAll('.spotify-play-btn').forEach(btn => {
    const idx = parseInt(btn.getAttribute('data-index'), 10);
    if (idx === state.currentIndex && isPlaying) {
      btn.classList.add('playing');
      btn.innerHTML = `<svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor"><path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z"/></svg>`;
    } else {
      btn.classList.remove('playing');
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M7.05 3.606l13.49 7.77a.7.7 0 0 1 0 1.214l-13.49 7.77a.7.7 0 0 1-1.05-.607V4.213a.7.7 0 0 1 1.05-.607z"/></svg>`;
    }
  });
}

function nextSong() {
  if (state.repeatMode === 2) {
    // Repeat one
    audio.currentTime = 0;
    playAudio();
    return;
  }

  let nextIdx;
  if (state.isShuffle) {
    nextIdx = getRandomSongIndex(state.currentIndex);
  } else {
    nextIdx = (state.currentIndex + 1) % SONGS_DATA.length;
  }
  loadSong(nextIdx, true);
}

function prevSong() {
  // If track has been playing for more than 3 seconds, replay it from start
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }

  let prevIdx;
  if (state.isShuffle) {
    prevIdx = getRandomSongIndex(state.currentIndex);
  } else {
    prevIdx = (state.currentIndex - 1 + SONGS_DATA.length) % SONGS_DATA.length;
  }
  loadSong(prevIdx, true);
}

function getRandomSongIndex(excludeIdx) {
  if (SONGS_DATA.length <= 1) return 0;
  let rand;
  do {
    rand = Math.floor(Math.random() * SONGS_DATA.length);
  } while (rand === excludeIdx);
  return rand;
}

function toggleShuffle() {
  state.isShuffle = !state.isShuffle;
  btnShuffle.classList.toggle('active', state.isShuffle);
  showToast(state.isShuffle ? "Shuffle enabled" : "Shuffle disabled");
}

function toggleRepeat() {
  // Cycle: 0 (off) -> 1 (all) -> 2 (one) -> 0
  state.repeatMode = (state.repeatMode + 1) % 3;
  if (state.repeatMode === 0) {
    btnRepeat.classList.remove('active', 'repeat-one');
    showToast("Repeat disabled");
  } else if (state.repeatMode === 1) {
    btnRepeat.classList.add('active');
    btnRepeat.classList.remove('repeat-one');
    showToast("Repeat playlist enabled");
  } else if (state.repeatMode === 2) {
    btnRepeat.classList.add('active', 'repeat-one');
    showToast("Repeat track enabled");
  }
}

// -----------------------------------------------------------------------------
// SCRUBBER & VOLUME
// -----------------------------------------------------------------------------

function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function updateProgress() {
  if (state.isScrubbing) return;
  const current = audio.currentTime;
  const duration = audio.duration || 0;

  timeCurrent.textContent = formatTime(current);
  if (duration > 0) {
    timeTotal.textContent = formatTime(duration);
    const percent = (current / duration) * 100;
    progressFill.style.width = `${percent}%`;
    progressHandle.style.left = `${percent}%`;
  }
}

function seekAudio(e) {
  const rect = progressWrapper.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const width = rect.width;
  let percent = Math.max(0, Math.min(1, clickX / width));
  if (audio.duration) {
    audio.currentTime = percent * audio.duration;
    progressFill.style.width = `${percent * 100}%`;
    progressHandle.style.left = `${percent * 100}%`;
  }
}

function updateVolumeUI(vol) {
  const percent = vol * 100;
  volumeFill.style.width = `${percent}%`;
  volumeHandle.style.left = `${percent}%`;

  if (vol === 0 || state.isMuted) {
    volHigh.style.display = 'none';
    volMuted.style.display = 'block';
  } else {
    volHigh.style.display = 'block';
    volMuted.style.display = 'none';
  }
}

function setVolumeFromEvent(e) {
  const rect = volumeWrapper.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const width = rect.width;
  let vol = Math.max(0, Math.min(1, clickX / width));
  state.volume = vol;
  state.isMuted = (vol === 0);
  audio.volume = vol;
  updateVolumeUI(vol);
}

function toggleMute() {
  if (state.isMuted) {
    state.isMuted = false;
    audio.volume = state.previousVolume || 0.8;
    state.volume = audio.volume;
    updateVolumeUI(audio.volume);
    showToast("Audio unmuted");
  } else {
    state.previousVolume = state.volume;
    state.isMuted = true;
    audio.volume = 0;
    state.volume = 0;
    updateVolumeUI(0);
    showToast("Audio muted");
  }
}

// -----------------------------------------------------------------------------
// LIKED SONGS SYSTEM
// -----------------------------------------------------------------------------

function toggleLike(songId) {
  if (state.likedSongs.has(songId)) {
    state.likedSongs.delete(songId);
    showToast("Removed from Liked Songs");
  } else {
    state.likedSongs.add(songId);
    showToast("Added to Liked Songs");
  }

  // Persist to localStorage
  localStorage.setItem('spotify_liked_tracks', JSON.stringify([...state.likedSongs]));

  // Update indicators
  updateLikedBadges();
  updateActiveSongVisuals();

  const currentSong = SONGS_DATA[state.currentIndex];
  const isCurrentLiked = state.likedSongs.has(currentSong.id);
  playerHeart.classList.toggle('liked', isCurrentLiked);
  rightPanelHeart.classList.toggle('liked', isCurrentLiked);

  // If in Liked View, re-render
  if (state.currentView === 'liked') {
    renderLikedSongsTable();
  }
}

function updateLikedBadges() {
  const count = state.likedSongs.size;
  likedCountBadge.textContent = `${count} songs`;
  likedSongsStat.textContent = `${count} songs`;
}

// -----------------------------------------------------------------------------
// DYNAMIC COLOR & AMBIENCE
// -----------------------------------------------------------------------------
function updateAmbientColor(hex) {
  ambientBackdrop.style.background = `linear-gradient(180deg, ${hex}aa 0%, rgba(18, 18, 18, 0) 100%)`;
  lyricsOverlay.style.background = `linear-gradient(180deg, ${hex}dd 0%, #121212 100%)`;
}

// -----------------------------------------------------------------------------
// RENDERERS
// -----------------------------------------------------------------------------

function renderQuickAccessGrid() {
  quickAccessGrid.innerHTML = '';
  // Show up to 6 tracks in top quick access
  SONGS_DATA.slice(0, 6).forEach((song, idx) => {
    const card = document.createElement('div');
    card.className = 'quick-card';
    card.setAttribute('data-index', idx);
    card.innerHTML = `
      <img class="quick-card-img" src="${song.cover}" alt="${song.title}" />
      <span class="quick-card-title">${song.title}</span>
      <button class="quick-play-btn" title="Play ${song.title}">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M7.05 3.606l13.49 7.77a.7.7 0 0 1 0 1.214l-13.49 7.77a.7.7 0 0 1-1.05-.607V4.213a.7.7 0 0 1 1.05-.607z"/>
        </svg>
      </button>
    `;

    card.addEventListener('click', (e) => {
      loadSong(idx, true);
    });

    quickAccessGrid.appendChild(card);
  });
}

function renderFeaturedCards() {
  featuredCardsGrid.innerHTML = '';
  SONGS_DATA.forEach((song, idx) => {
    const card = document.createElement('div');
    card.className = 'music-card';
    card.setAttribute('data-index', idx);
    card.innerHTML = `
      <div class="music-card-art">
        <img src="${song.cover}" alt="${song.title}" loading="lazy" />
        <button class="spotify-play-btn" data-index="${idx}" title="Play ${song.title}">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M7.05 3.606l13.49 7.77a.7.7 0 0 1 0 1.214l-13.49 7.77a.7.7 0 0 1-1.05-.607V4.213a.7.7 0 0 1 1.05-.607z"/>
          </svg>
        </button>
      </div>
      <div class="music-card-title" title="${song.title}">${song.title}</div>
      <div class="music-card-desc">${song.artist} &bull; ${song.album}</div>
    `;

    card.addEventListener('click', () => {
      loadSong(idx, true);
    });

    featuredCardsGrid.appendChild(card);
  });
}

function renderTracklistTable() {
  tracklistBody.innerHTML = '';
  SONGS_DATA.forEach((song, idx) => {
    const isLiked = state.likedSongs.has(song.id);
    const row = document.createElement('div');
    row.className = `track-row ${idx === state.currentIndex ? 'active' : ''}`;
    row.setAttribute('data-index', idx);
    row.innerHTML = `
      <div class="td-index">
        <span class="row-index-num">${idx + 1}</span>
        <svg class="row-play-icon" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
          <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.287V1.713z"/>
        </svg>
        <div class="equalizer-bars">
          <div class="eq-bar"></div>
          <div class="eq-bar"></div>
          <div class="eq-bar"></div>
          <div class="eq-bar"></div>
        </div>
      </div>
      <div class="td-title">
        <img class="row-cover" src="${song.cover}" alt="${song.title}" loading="lazy" />
        <div class="td-title-meta">
          <span class="td-title-text">${song.title}</span>
          <span class="td-artist-text">${song.artist}</span>
        </div>
      </div>
      <div class="td-album">${song.album}</div>
      <div class="td-date">${song.dateAdded}</div>
      <div class="td-duration td-duration-col">
        <button class="row-heart-btn ${isLiked ? 'liked' : ''}" data-song-id="${song.id}" title="${isLiked ? 'Remove from Liked Songs' : 'Save to Liked Songs'}">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
            <path d="M15.724 4.22A4.13 4.13 0 0 0 12.118.995c-1.42 0-2.73.65-3.618 1.73A4.757 4.757 0 0 0 4.882.995 4.13 4.13 0 0 0 1.276 4.22c-.672 2.378.14 5.4 3.738 8.625 2.11 1.89 3.327 2.66 3.486 2.76a.75.75 0 0 0 .822 0c.159-.1 1.376-.87 3.486-2.76 3.598-3.225 4.41-6.247 3.738-8.625z"/>
          </svg>
        </button>
        <span>${song.duration}</span>
      </div>
    `;

    // Row click
    row.addEventListener('click', (e) => {
      if (e.target.closest('.row-heart-btn')) return;
      if (state.currentIndex === idx) {
        togglePlayPause();
      } else {
        loadSong(idx, true);
      }
    });

    // Heart click
    const heartBtn = row.querySelector('.row-heart-btn');
    heartBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLike(song.id);
    });

    tracklistBody.appendChild(row);
  });
}

function renderArtistsGrid() {
  artistsGrid.innerHTML = '';
  // Unique artists
  const artistsMap = new Map();
  SONGS_DATA.forEach(s => {
    if (!artistsMap.has(s.artist)) {
      artistsMap.set(s.artist, s);
    }
  });

  artistsMap.forEach((song, artistName) => {
    const card = document.createElement('div');
    card.className = 'artist-card';
    card.innerHTML = `
      <div class="artist-card-art">
        <img src="${song.cover}" alt="${artistName}" loading="lazy" />
        <button class="spotify-play-btn" title="Play ${artistName}">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M7.05 3.606l13.49 7.77a.7.7 0 0 1 0 1.214l-13.49 7.77a.7.7 0 0 1-1.05-.607V4.213a.7.7 0 0 1 1.05-.607z"/>
          </svg>
        </button>
      </div>
      <div class="artist-card-name">${artistName}</div>
      <div class="artist-card-tag">Artist</div>
    `;

    card.addEventListener('click', () => {
      // Find first track of this artist and play
      const targetIdx = SONGS_DATA.findIndex(s => s.artist === artistName);
      if (targetIdx !== -1) {
        loadSong(targetIdx, true);
      }
    });

    artistsGrid.appendChild(card);
  });
}

function renderGenreCards() {
  genreCardsGrid.innerHTML = '';
  GENRE_CARDS.forEach(genre => {
    const card = document.createElement('div');
    card.className = 'genre-card';
    card.style.backgroundColor = genre.color;
    card.innerHTML = `
      <h3 class="genre-title">${genre.title}</h3>
      <img src="${genre.img}" alt="${genre.title}" loading="lazy" />
    `;
    card.addEventListener('click', () => {
      globalSearchInput.value = genre.title;
      handleSearch(genre.title);
    });
    genreCardsGrid.appendChild(card);
  });
}

function renderLikedSongsTable() {
  likedTracklistBody.innerHTML = '';
  const likedList = SONGS_DATA.filter(s => state.likedSongs.has(s.id));

  if (likedList.length === 0) {
    likedTracklistBody.innerHTML = `
      <div style="padding: 40px; text-align: center; color: var(--sp-subtext);">
        <h3>No liked songs yet</h3>
        <p style="margin-top: 8px;">Explore tracks and tap the heart icon to save them here.</p>
      </div>
    `;
    return;
  }

  likedList.forEach((song, rowIdx) => {
    const originalIdx = SONGS_DATA.findIndex(s => s.id === song.id);
    const row = document.createElement('div');
    row.className = `track-row ${originalIdx === state.currentIndex ? 'active' : ''}`;
    row.setAttribute('data-index', originalIdx);
    row.innerHTML = `
      <div class="td-index">
        <span class="row-index-num">${rowIdx + 1}</span>
        <svg class="row-play-icon" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
          <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.287V1.713z"/>
        </svg>
        <div class="equalizer-bars">
          <div class="eq-bar"></div>
          <div class="eq-bar"></div>
          <div class="eq-bar"></div>
          <div class="eq-bar"></div>
        </div>
      </div>
      <div class="td-title">
        <img class="row-cover" src="${song.cover}" alt="${song.title}" />
        <div class="td-title-meta">
          <span class="td-title-text">${song.title}</span>
          <span class="td-artist-text">${song.artist}</span>
        </div>
      </div>
      <div class="td-album">${song.album}</div>
      <div class="td-date">${song.dateAdded}</div>
      <div class="td-duration td-duration-col">
        <button class="row-heart-btn liked" data-song-id="${song.id}" title="Remove from Liked Songs">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
            <path d="M15.724 4.22A4.13 4.13 0 0 0 12.118.995c-1.42 0-2.73.65-3.618 1.73A4.757 4.757 0 0 0 4.882.995 4.13 4.13 0 0 0 1.276 4.22c-.672 2.378.14 5.4 3.738 8.625 2.11 1.89 3.327 2.66 3.486 2.76a.75.75 0 0 0 .822 0c.159-.1 1.376-.87 3.486-2.76 3.598-3.225 4.41-6.247 3.738-8.625z"/>
          </svg>
        </button>
        <span>${song.duration}</span>
      </div>
    `;

    row.addEventListener('click', (e) => {
      if (e.target.closest('.row-heart-btn')) return;
      loadSong(originalIdx, true);
    });

    const heart = row.querySelector('.row-heart-btn');
    heart.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLike(song.id);
    });

    likedTracklistBody.appendChild(row);
  });
}

function updateActiveSongVisuals() {
  document.querySelectorAll('.track-row').forEach(row => {
    const idx = parseInt(row.getAttribute('data-index'), 10);
    const isCurrent = (idx === state.currentIndex);
    row.classList.toggle('active', isCurrent);
    if (isCurrent && state.isPlaying) {
      row.classList.add('playing');
    } else {
      row.classList.remove('playing');
    }

    // Refresh like status icon on row
    const heart = row.querySelector('.row-heart-btn');
    if (heart) {
      const songId = parseInt(heart.getAttribute('data-song-id'), 10);
      const isLiked = state.likedSongs.has(songId);
      heart.classList.toggle('liked', isLiked);
    }
  });
}

function updateQueuePreview() {
  const nextIdx = (state.currentIndex + 1) % SONGS_DATA.length;
  const nextSong = SONGS_DATA[nextIdx];
  const currentSong = SONGS_DATA[state.currentIndex];

  nextQueueItem.innerHTML = `
    <img src="${nextSong.cover}" style="width:44px; height:44px; border-radius:4px; object-fit:cover;" alt="${nextSong.title}" />
    <div style="overflow:hidden; display:flex; flex-direction:column; gap:2px;">
      <span style="font-size:0.88rem; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${nextSong.title}</span>
      <span style="font-size:0.78rem; color:var(--sp-subtext); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${nextSong.artist}</span>
    </div>
  `;

  // Render Full Queue tab items
  queueNowPlayingRow.innerHTML = `
    <div style="display:flex; align-items:center; gap:12px; padding:8px 0;">
      <img src="${currentSong.cover}" style="width:40px; height:40px; border-radius:4px; object-fit:cover;" />
      <div style="overflow:hidden;">
        <div style="font-size:0.9rem; font-weight:700; color:var(--sp-green);">${currentSong.title}</div>
        <div style="font-size:0.78rem; color:var(--sp-subtext);">${currentSong.artist}</div>
      </div>
    </div>
  `;

  queueListItems.innerHTML = '';
  for (let i = 1; i < SONGS_DATA.length; i++) {
    const qIdx = (state.currentIndex + i) % SONGS_DATA.length;
    const qSong = SONGS_DATA[qIdx];
    const qRow = document.createElement('div');
    qRow.style.cssText = "display:flex; align-items:center; gap:12px; padding:6px 0; cursor:pointer;";
    qRow.innerHTML = `
      <span style="color:var(--sp-subtext); font-size:0.8rem; width:16px;">${i}</span>
      <img src="${qSong.cover}" style="width:36px; height:36px; border-radius:4px; object-fit:cover;" />
      <div style="overflow:hidden;">
        <div style="font-size:0.85rem; font-weight:600; white-space:nowrap; text-overflow:ellipsis;">${qSong.title}</div>
        <div style="font-size:0.75rem; color:var(--sp-subtext);">${qSong.artist}</div>
      </div>
    `;
    qRow.addEventListener('click', () => {
      loadSong(qIdx, true);
    });
    queueListItems.appendChild(qRow);
  }
}

function renderLyrics(song) {
  lyricsLinesBox.innerHTML = '';
  song.lyrics.forEach((line, index) => {
    const lineEl = document.createElement('div');
    lineEl.className = `lyric-line ${index === 0 ? 'active' : ''}`;
    lineEl.textContent = line;
    lineEl.addEventListener('click', () => {
      document.querySelectorAll('.lyric-line').forEach(l => l.classList.remove('active'));
      lineEl.classList.add('active');
    });
    lyricsLinesBox.appendChild(lineEl);
  });
}

// -----------------------------------------------------------------------------
// SEARCH SYSTEM
// -----------------------------------------------------------------------------
function handleSearch(query) {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    searchResultsContainer.style.display = 'none';
    genreCardsGrid.style.display = 'grid';
    btnClearSearch.style.display = 'none';
    return;
  }

  btnClearSearch.style.display = 'block';
  searchResultsContainer.style.display = 'grid';
  genreCardsGrid.style.display = 'none';

  // Filter songs
  const matches = SONGS_DATA.filter(s => 
    s.title.toLowerCase().includes(trimmed) || 
    s.artist.toLowerCase().includes(trimmed) || 
    s.album.toLowerCase().includes(trimmed)
  );

  if (matches.length > 0) {
    const top = matches[0];
    const topIdx = SONGS_DATA.findIndex(s => s.id === top.id);

    searchTopResult.innerHTML = `
      <div class="top-match-card" data-index="${topIdx}">
        <img class="top-match-art" src="${top.cover}" alt="${top.title}" />
        <h2 class="top-match-title">${top.title}</h2>
        <p style="color:var(--sp-subtext); font-size:0.9rem;">${top.artist}</p>
        <span class="top-match-badge">Song</span>
        <button class="spotify-play-btn large" style="position:absolute; right:20px; bottom:20px;" title="Play ${top.title}">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M7.05 3.606l13.49 7.77a.7.7 0 0 1 0 1.214l-13.49 7.77a.7.7 0 0 1-1.05-.607V4.213a.7.7 0 0 1 1.05-.607z"/>
          </svg>
        </button>
      </div>
    `;

    searchTopResult.querySelector('.top-match-card').addEventListener('click', () => {
      loadSong(topIdx, true);
    });

    searchSongsList.innerHTML = '';
    matches.slice(0, 5).forEach((song) => {
      const origIdx = SONGS_DATA.findIndex(s => s.id === song.id);
      const row = document.createElement('div');
      row.className = 'track-row';
      row.style.gridTemplateColumns = '32px 1fr 60px';
      row.innerHTML = `
        <div class="td-index">
          <svg class="row-play-icon" style="display:block;" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
            <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.287V1.713z"/>
          </svg>
        </div>
        <div class="td-title">
          <img class="row-cover" src="${song.cover}" alt="${song.title}" style="width:36px;height:36px;" />
          <div class="td-title-meta">
            <span class="td-title-text">${song.title}</span>
            <span class="td-artist-text">${song.artist}</span>
          </div>
        </div>
        <div class="td-duration" style="text-align:right;">${song.duration}</div>
      `;
      row.addEventListener('click', () => {
        loadSong(origIdx, true);
      });
      searchSongsList.appendChild(row);
    });
  } else {
    searchTopResult.innerHTML = `
      <div style="padding: 24px; color: var(--sp-subtext);">
        <h3>No matches found for "${query}"</h3>
        <p style="margin-top: 8px;">Please check spelling or try another keyword.</p>
      </div>
    `;
    searchSongsList.innerHTML = '';
  }
}

// -----------------------------------------------------------------------------
// VIEW SWITCHER
// -----------------------------------------------------------------------------
function switchView(viewName) {
  state.currentView = viewName;

  // Nav buttons
  navHome.classList.toggle('active', viewName === 'home');
  navSearch.classList.toggle('active', viewName === 'search');

  // Views
  viewHome.classList.toggle('active', viewName === 'home');
  viewSearch.classList.toggle('active', viewName === 'search');
  viewLiked.classList.toggle('active', viewName === 'liked');

  if (viewName === 'search') {
    globalSearchInput.focus();
  } else if (viewName === 'liked') {
    renderLikedSongsTable();
  }
}

// -----------------------------------------------------------------------------
// TOAST NOTIFICATIONS
// -----------------------------------------------------------------------------
let toastTimer = null;
function showToast(text) {
  toastMessage.textContent = text;
  toastMessage.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastMessage.classList.remove('show');
  }, 2400);
}

// -----------------------------------------------------------------------------
// EVENT LISTENERS BINDINGS
// -----------------------------------------------------------------------------
function attachEventListeners() {
  // HTML5 Audio Listeners
  audio.addEventListener('timeupdate', updateProgress);
  audio.addEventListener('ended', nextSong);
  audio.addEventListener('loadedmetadata', () => {
    if (audio.duration) {
      timeTotal.textContent = formatTime(audio.duration);
    }
  });

  // Play/Pause button
  btnPlayPause.addEventListener('click', togglePlayPause);
  btnNext.addEventListener('click', nextSong);
  btnPrev.addEventListener('click', prevSong);
  btnShuffle.addEventListener('click', toggleShuffle);
  btnRepeat.addEventListener('click', toggleRepeat);

  // Heart buttons
  playerHeart.addEventListener('click', () => {
    toggleLike(SONGS_DATA[state.currentIndex].id);
  });
  rightPanelHeart.addEventListener('click', () => {
    toggleLike(SONGS_DATA[state.currentIndex].id);
  });

  // Scrubber scrubbing
  progressWrapper.addEventListener('click', seekAudio);

  let isMouseDownOnProgress = false;
  progressWrapper.addEventListener('mousedown', (e) => {
    isMouseDownOnProgress = true;
    state.isScrubbing = true;
    seekAudio(e);
  });
  window.addEventListener('mousemove', (e) => {
    if (isMouseDownOnProgress) {
      seekAudio(e);
    }
  });
  window.addEventListener('mouseup', () => {
    if (isMouseDownOnProgress) {
      isMouseDownOnProgress = false;
      state.isScrubbing = false;
    }
  });

  // Volume slider
  volumeWrapper.addEventListener('click', setVolumeFromEvent);
  let isMouseDownOnVolume = false;
  volumeWrapper.addEventListener('mousedown', (e) => {
    isMouseDownOnVolume = true;
    setVolumeFromEvent(e);
  });
  window.addEventListener('mousemove', (e) => {
    if (isMouseDownOnVolume) {
      setVolumeFromEvent(e);
    }
  });
  window.addEventListener('mouseup', () => {
    if (isMouseDownOnVolume) {
      isMouseDownOnVolume = false;
    }
  });
  btnVolumeIcon.addEventListener('click', toggleMute);

  // Navigation Links
  navHome.addEventListener('click', () => switchView('home'));
  navSearch.addEventListener('click', () => switchView('search'));
  logoBtn.addEventListener('click', () => switchView('home'));
  libLikedSongs.addEventListener('click', () => switchView('liked'));
  libMainPlaylist.addEventListener('click', () => switchView('home'));

  // Global Search Input
  globalSearchInput.addEventListener('input', (e) => {
    switchView('search');
    handleSearch(e.target.value);
  });
  btnClearSearch.addEventListener('click', () => {
    globalSearchInput.value = '';
    handleSearch('');
    globalSearchInput.focus();
  });

  // Right Panel toggle
  btnNowPlayingPanel.addEventListener('click', () => {
    state.rightPanelOpen = !state.rightPanelOpen;
    rightPanel.classList.toggle('hidden', !state.rightPanelOpen);
    btnNowPlayingPanel.classList.toggle('active', state.rightPanelOpen);
  });
  btnCloseRightPanel.addEventListener('click', () => {
    state.rightPanelOpen = false;
    rightPanel.classList.add('hidden');
    btnNowPlayingPanel.classList.remove('active');
  });

  // Queue toggle
  btnQueueToggle.addEventListener('click', () => {
    if (state.rightPanelTab === 'queue' && state.rightPanelOpen) {
      state.rightPanelOpen = false;
      rightPanel.classList.add('hidden');
    } else {
      state.rightPanelOpen = true;
      rightPanel.classList.remove('hidden');
      state.rightPanelTab = 'queue';
      rightPanelHeading.textContent = "Queue";
      nowPlayingPanelContent.style.display = 'none';
      queuePanelContent.style.display = 'flex';
      btnQueueToggle.classList.add('active');
      btnNowPlayingPanel.classList.remove('active');
    }
  });

  btnOpenQueueTab.addEventListener('click', () => {
    state.rightPanelTab = 'queue';
    rightPanelHeading.textContent = "Queue";
    nowPlayingPanelContent.style.display = 'none';
    queuePanelContent.style.display = 'flex';
  });

  // Expand view on thumbnail click
  playerThumbBtn.addEventListener('click', () => {
    state.rightPanelOpen = true;
    state.rightPanelTab = 'now-playing';
    rightPanel.classList.remove('hidden');
    rightPanelHeading.textContent = "Now Playing";
    nowPlayingPanelContent.style.display = 'flex';
    queuePanelContent.style.display = 'none';
    btnNowPlayingPanel.classList.add('active');
    btnQueueToggle.classList.remove('active');
  });

  // Lyrics toggle
  btnLyricsToggle.addEventListener('click', () => {
    state.lyricsOpen = !state.lyricsOpen;
    lyricsOverlay.classList.toggle('active', state.lyricsOpen);
    btnLyricsToggle.classList.toggle('active', state.lyricsOpen);
  });
  btnCloseLyrics.addEventListener('click', () => {
    state.lyricsOpen = false;
    lyricsOverlay.classList.remove('active');
    btnLyricsToggle.classList.remove('active');
  });

  // Fullscreen Mode
  btnFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        showToast("Fullscreen request denied");
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  });

  // Hero Play Button
  heroPlayBtn.addEventListener('click', () => {
    loadSong(0, true);
  });
  btnFollowPlaylist.addEventListener('click', () => {
    showToast("Added to Your Library");
  });
  btnPlayLiked.addEventListener('click', () => {
    const firstLiked = SONGS_DATA.find(s => state.likedSongs.has(s.id));
    if (firstLiked) {
      const idx = SONGS_DATA.findIndex(s => s.id === firstLiked.id);
      loadSong(idx, true);
    } else {
      showToast("No liked songs to play");
    }
  });

  // User Profile
  document.getElementById('user-profile-menu-toggle').addEventListener('click', () => {
    showToast("Signed in as Nandh");
  });

  // Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    // If typing in search box, do not intercept
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    switch (e.code) {
      case 'Space':
        e.preventDefault();
        togglePlayPause();
        break;
      case 'ArrowRight':
        e.preventDefault();
        audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        audio.currentTime = Math.max(0, audio.currentTime - 5);
        break;
      case 'ArrowUp':
        e.preventDefault();
        state.volume = Math.min(1, state.volume + 0.1);
        state.isMuted = false;
        audio.volume = state.volume;
        updateVolumeUI(state.volume);
        break;
      case 'ArrowDown':
        e.preventDefault();
        state.volume = Math.max(0, state.volume - 0.1);
        state.isMuted = (state.volume === 0);
        audio.volume = state.volume;
        updateVolumeUI(state.volume);
        break;
      case 'KeyM':
        toggleMute();
        break;
      case 'KeyL':
        toggleLike(SONGS_DATA[state.currentIndex].id);
        break;
      case 'KeyS':
        toggleShuffle();
        break;
      case 'KeyR':
        toggleRepeat();
        break;
    }
  });
}

// -----------------------------------------------------------------------------
// BOOTSTRAP APP
// -----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', init);
