// Play/pause functionality and playback bar update
window.addEventListener('DOMContentLoaded', function() {
  const playButton = document.getElementById('play-btn');
  const audio = document.getElementById('audio-player');
  const progressBar = document.querySelector('.progress-bar');
  const currTime = document.querySelector('.curr-time');
  const totTime = document.querySelector('.tot-time');
  const volumeBar = document.getElementById('volume-bar');
  const volumeIcon = document.getElementById('volume-icon');
  const albumArt = document.querySelector('.album-art');
  const songTitle = document.querySelector('.song-title');
  const songArtist = document.querySelector('.song-artist');
  const songLike = document.querySelector('.song-like');
  const cards = document.querySelectorAll('.card');
  let lastSelectedCard = null;

  // Set initial volume
  if (audio && volumeBar) {
    audio.volume = volumeBar.value / 100;
  }

  // Volume control
  if (volumeBar && audio) {
    volumeBar.addEventListener('input', function() {
      audio.volume = volumeBar.value / 100;
      updateVolumeIcon(volumeBar.value);
    });
  }

  // Volume icon click to mute/unmute
  if (volumeIcon && audio) {
    volumeIcon.addEventListener('click', function() {
      if (audio.volume > 0) {
        audio.volume = 0;
        volumeBar.value = 0;
        updateVolumeIcon(0);
      } else {
        audio.volume = 0.7;
        volumeBar.value = 70;
        updateVolumeIcon(70);
      }
    });
  }

  function updateVolumeIcon(value) {
    if (value == 0) {
      volumeIcon.className = 'fa-solid fa-volume-xmark volume-icon';
    } else if (value < 50) {
      volumeIcon.className = 'fa-solid fa-volume-low volume-icon';
    } else {
      volumeIcon.className = 'fa-solid fa-volume-high volume-icon';
    }
  }

  // Like button toggle
  if (songLike) {
    songLike.addEventListener('click', function() {
      songLike.classList.toggle('liked');
      if (songLike.classList.contains('liked')) {
        songLike.className = 'fa-solid fa-heart song-like liked';
      } else {
        songLike.className = 'fa-regular fa-heart song-like';
      }
    });
  }

  // Make cards clickable to play the song with animation
  cards.forEach(card => {
    card.addEventListener('click', function() {
      const songUrl = card.getAttribute('data-song');
      const title = card.getAttribute('data-title');
      const artist = card.getAttribute('data-artist');
      const img = card.getAttribute('data-img');

      if (audio && songUrl) {
        // Update player UI
        audio.src = songUrl;
        songTitle.textContent = title;
        songArtist.textContent = artist;
        albumArt.src = img;
        albumArt.classList.add('show');

        // Play the song
        audio.currentTime = 0;
        audio.play();
        playButton.classList.remove('fa-circle-play');
        playButton.classList.add('fa-circle-pause');
      }

      // Update selected card styling
      if (lastSelectedCard) {
        lastSelectedCard.classList.remove('selected-card');
      }
      card.classList.add('selected-card');
      lastSelectedCard = card;
    });
  });

  // Search bar interactivity
  const searchInput = document.querySelector('.search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const query = searchInput.value.toLowerCase();
      cards.forEach(card => {
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        const info = card.querySelector('.card-info').textContent.toLowerCase();
        if (title.includes(query) || info.includes(query)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min < 10 ? '0' : ''}${min}:${sec < 10 ? '0' : ''}${sec}`;
  }

  if (audio) {
    audio.addEventListener('loadedmetadata', function() {
      if (totTime) totTime.textContent = formatTime(audio.duration);
      if (progressBar) progressBar.max = Math.floor(audio.duration);
    });

    audio.addEventListener('timeupdate', function() {
      if (currTime) currTime.textContent = formatTime(audio.currentTime);
      if (progressBar) progressBar.value = Math.floor(audio.currentTime);
    });

    if (progressBar) {
      progressBar.addEventListener('input', function() {
        audio.currentTime = progressBar.value;
      });
    }
  }

  if (playButton && audio) {
    playButton.addEventListener('click', function() {
      if (audio.paused) {
        audio.play();
        playButton.classList.remove('fa-circle-play');
        playButton.classList.add('fa-circle-pause');
      } else {
        audio.pause();
        playButton.classList.remove('fa-circle-pause');
        playButton.classList.add('fa-circle-play');
      }
    });

    audio.addEventListener('ended', function() {
      playButton.classList.remove('fa-circle-pause');
      playButton.classList.add('fa-circle-play');
    });
  }
});
