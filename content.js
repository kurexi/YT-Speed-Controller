// A unique key to save your speed data in the browser's storage
const STORAGE_KEY = 'yt-custom-playback-speed';

// Helper functions to get and save the speed
function getStoredSpeed() {
  // Retrieve the saved speed, or default to 1.0 if none exists
  return parseFloat(localStorage.getItem(STORAGE_KEY)) || 1.0;
}

function saveSpeed(speed) {
  localStorage.setItem(STORAGE_KEY, speed);
}

// Function to inject our UI and apply the saved speed
function setupSpeedController() {
  const video = document.querySelector('video');
  const playerContainer = document.querySelector('.html5-video-player');

  if (!video || !playerContainer) return;

  // 1. Instantly apply the stored speed when the player is found
  video.playbackRate = getStoredSpeed();

  // 2. Ensure speed is enforced when the video source file changes 
  // (YouTube sometimes swaps the video file inside the same <video> tag)
  video.addEventListener('loadeddata', () => {
    video.playbackRate = getStoredSpeed();
  });

  // 3. Catch manual speed changes from YouTube's native gear menu
  video.addEventListener('ratechange', () => {
    // Only save if the video is fully loaded, to ignore YouTube's initial setup quirks
    if (video.readyState === 4) {
      saveSpeed(video.playbackRate);
      
      // Update the UI text if the indicator exists
      const indicator = document.getElementById('yt-persistent-speed-indicator');
      if (indicator) {
        indicator.textContent = `Speed: ${video.playbackRate.toFixed(2)}x`;
      }
    }
  });

  // If our indicator already exists, we stop here so we don't duplicate it
  if (document.getElementById('yt-persistent-speed-indicator')) return;

  // --- BUILD THE UI ---
  const indicator = document.createElement('div');
  indicator.id = 'yt-persistent-speed-indicator';
  
  indicator.style.position = 'absolute';
  indicator.style.top = '60px'; 
  indicator.style.left = '20px';
  indicator.style.zIndex = '99999';
  indicator.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';
  indicator.style.color = '#fff';
  indicator.style.padding = '6px 12px';
  indicator.style.borderRadius = '4px';
  indicator.style.fontSize = '14px';
  indicator.style.fontWeight = 'bold';
  indicator.style.fontFamily = 'Roboto, Arial, sans-serif';
  indicator.style.pointerEvents = 'none'; 
  indicator.style.transition = 'opacity 0.25s cubic-bezier(0.0,0.0,0.2,1)';

  playerContainer.appendChild(indicator);
  indicator.textContent = `Speed: ${video.playbackRate.toFixed(2)}x`;

  // Inject CSS to sync with YouTube's auto-hide controls
  const style = document.createElement('style');
  style.textContent = `
    .html5-video-player.ytp-autohide #yt-persistent-speed-indicator {
      opacity: 0 !important;
    }
  `;
  document.head.appendChild(style);
}

// --- EVENT DRIVEN INITIALIZATION ---
// Instead of setInterval, we wait for YouTube to tell us it navigated to a new video
document.addEventListener('yt-navigate-finish', () => {
  // We use a tiny 500ms delay to give YouTube's DOM time to render the player elements
  setTimeout(setupSpeedController, 500);
});

// Also run once on the initial page load (for the very first video you open)
window.addEventListener('load', () => {
  setTimeout(setupSpeedController, 500);
});

// --- HOTKEY LOGIC ---
document.addEventListener('keydown', (event) => {
  // Ignore hotkeys if typing in a search bar or comment box
  const activeEl = document.activeElement;
  if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.isContentEditable)) {
    return;
  }

  const video = document.querySelector('video');
  if (!video) return;

  let newSpeed = getStoredSpeed();

  if (event.key === '[') {
    newSpeed = Math.max(0.25, newSpeed - 0.25);
  } else if (event.key === ']') {
    newSpeed = Math.min(16.0, newSpeed + 0.25);
  } else if (event.key === '\\') {
    newSpeed = 1.0;
  } else {
    return; // If it's not our hotkey, do nothing
  }

  // Apply to video and save to local storage
  video.playbackRate = newSpeed;
  saveSpeed(newSpeed);
});