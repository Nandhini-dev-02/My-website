# Spotify Web Player Clone

A pixel-perfect, feature-rich Spotify Web Player clone built with **Vanilla HTML5**, **CSS3**, and **Modern JavaScript**, loaded with all 7 requested song tracks.

---

## 🎵 Included Song Tracks & Audio Sources

All 7 songs use the exact Cloudinary MP3 links provided:

| # | Song Title | Artist | Cloudinary Stream URL |
|---|---|---|---|
| 1 | **Jailer 2 Theme** | Anirudh Ravichander | `https://res.cloudinary.com/bav1pamd/video/upload/v1794979421/Jailer_2_Theme.mp3` |
| 2 | **Hukum - Reloaded** | Anirudh Ravichander, Super Subu | `https://res.cloudinary.com/bav1pamd/video/upload/v1794979403/Hukum_Reloaded.mp3` |
| 3 | **Dileep Theme (Instrumental)** | Gopi Sundar | `https://res.cloudinary.com/bav1pamd/video/upload/v1794979395/Dileep_Theme_Instrumental.mp3` |
| 4 | **Dil Haareya** | Arijit Singh, Mithoon | `https://res.cloudinary.com/bav1pamd/video/upload/v1794979325/Dil_Haareya.mp3` |
| 5 | **Bindaas** | Vishal Dadlani, Shekhar Ravjiani | `https://res.cloudinary.com/bav1pamd/video/upload/v1794979243/Bindaas.mp3` |
| 6 | **Bindaas x Hukum Theme** | DJ Mashup Edition / Anirudh | `https://res.cloudinary.com/bav1pamd/video/upload/v1794978940/Bindaas_x_Hukum_Theme.mp3` |
| 7 | **Ala Bolelo** | Santhosh Narayanan | `https://res.cloudinary.com/bav1pamd/video/upload/v1794978721/Ala_Bolelo.mp3` |

---

## ✨ Features Included

### 1. 1:1 Spotify Desktop / Web UI
- **Exact Spotify Design Tokens**: Modern dark aesthetic (`#000000`, `#121212`, `#181818`, `#242424`), rounded containers (8px border radius), and Spotify Green (`#1ed760`).
- **Dynamic Ambient Gradient Header**: The hero backdrop smoothly transitions to match the dominant ambient color of the currently playing track.
- **Dynamic Greetings**: "Good morning", "Good afternoon", or "Good evening" depending on the local time of day.
- **Top Quick Access Cards**: 6 top-played quick cards with floating play buttons on hover.

### 2. Audio Engine & Controls
- **Full HTML5 Audio Playback**: Instant play, pause, smooth seek bar scrubbing, previous / next track handling.
- **Shuffle & 3-Stage Repeat**:
  - `Shuffle`: Non-repeating randomized track selection.
  - `Repeat Off` ➔ `Repeat Playlist` ➔ `Repeat Track (1)`.
- **Active Playing Equalizer Bars**: Real-time bouncing animated 4-bar equalizer replaces track numbers when a song is actively playing.
- **Interactive Scrubber**: Draggable progress slider with time elapsed and remaining duration.
- **Volume Controller & Mute Toggle**: Interactive volume slider with instant mute/unmute and volume memory.

### 3. Comprehensive Views
- **Home View**: Featured playlist banner, "Made For You" cards grid, official tracklist table, and popular artist shelf.
- **Search View**: Real-time instant search bar that searches by song name, artist, or album, plus colorful genre browse tiles.
- **Your Library & Liked Songs**:
  - Heart button on track rows, player bar, and artist panel.
  - Persistent liked songs system saved to `localStorage`.
  - Dedicated "Liked Songs" playlist view.
- **Right Side Panel (Now Playing & Queue)**:
  - High-res album artwork.
  - "About the Artist" biography card with verified monthly listener stats.
  - Next in queue preview and full queue re-ordering view.
- **Full Lyrics Overlay View**:
  - Immersive Spotify-style lyrics view with dynamic tinted background.
  - Clickable lyric lines with vocal focus styling.
- **Fullscreen Mode**: Toggle full-screen player experience with one click.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| <kbd>Space</kbd> | Play / Pause |
| <kbd>→</kbd> | Seek forward 5 seconds |
| <kbd>←</kbd> | Seek backward 5 seconds |
| <kbd>↑</kbd> | Volume up (+10%) |
| <kbd>↓</kbd> | Volume down (-10%) |
| <kbd>M</kbd> | Mute / Unmute audio |
| <kbd>L</kbd> | Like / Unlike current song |
| <kbd>S</kbd> | Toggle Shuffle mode |
| <kbd>R</kbd> | Cycle Repeat mode (Off / All / Track) |

---

## 🚀 How to Run

1. Open `index.html` directly in any modern web browser (Google Chrome, Microsoft Edge, Firefox, Brave, Safari).
2. Alternatively, run a lightweight HTTP server:
   ```bash
   # Using Python
   python -m http.server 8080

   # Or using npx serve
   npx serve .
   ```
   Then navigate to `http://localhost:8080` in your browser.
