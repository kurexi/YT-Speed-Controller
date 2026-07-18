// A unique key to save your speed data in the browser's storage
const STORAGE_KEY = 'yt-custom-playback-speed';
let indicatorTimeout; // NEW: Variable to manage our fade-out timer
let setupObserver;

// Helper functions to get and save the speed
function getStoredSpeed() {
  return parseFloat(localStorage.getItem(STORAGE_KEY)) || 1.0;
}

function saveSpeed(speed) {
  localStorage.setItem(STORAGE_KEY, speed);
}

// Function to inject our UI and apply the saved speed
function setupSpeedController() {
  const video = document.querySelector('video');
  const playerContainer = document.querySelector('.html5-video-player');

  if (!video || !playerContainer) return false;

  // 1. Instantly apply the stored speed when the player is found
  video.playbackRate = getStoredSpeed();

  if (!video.dataset.speedControllerBound) {
    video.dataset.speedControllerBound = 'true';

    // 2. Ensure speed is enforced when the video source file changes
    video.addEventListener('loadeddata', () => {
      video.playbackRate = getStoredSpeed();
    });

    // 3. Catch speed changes (both manual and hotkey) and update UI
    video.addEventListener('ratechange', () => {
      if (video.readyState === 4) {
        saveSpeed(video.playbackRate);
        
        const indicator = document.getElementById('yt-persistent-speed-indicator');
        if (indicator) {
          indicator.textContent = `Speed: ${video.playbackRate.toFixed(2)}x`;
          
          // --- NEW: FORCE SHOW LOGIC ---
          // Add the class that overrides the hidden state
          indicator.classList.add('force-show');
          
          // Clear any existing timers, then set a new one to remove the class after 2 seconds
          clearTimeout(indicatorTimeout);
          indicatorTimeout = setTimeout(() => {
            indicator.classList.remove('force-show');
          }, 2000); 
          // -----------------------------
        }
      }
    });
  }

  // If our indicator already exists, stop here
  if (document.getElementById('yt-persistent-speed-indicator')) return true;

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

  // Inject CSS to sync with YouTube's auto-hide controls, EXCEPT when force-show is active
  const style = document.createElement('style');
  style.textContent = `
    .html5-video-player.ytp-autohide #yt-persistent-speed-indicator:not(.force-show) {
      opacity: 0 !important;
    }
  `;
  document.head.appendChild(style);

  return true;
}

function initializeWhenReady() {
  if (setupSpeedController()) return;

  if (setupObserver) return;

  setupObserver = new MutationObserver(() => {
    if (setupSpeedController()) {
      setupObserver.disconnect();
      setupObserver = null;
    }
  });

  setupObserver.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
}

// --- EVENT DRIVEN INITIALIZATION ---
document.addEventListener('yt-navigate-finish', () => {
  setTimeout(initializeWhenReady, 500);
});

window.addEventListener('load', () => {
  setTimeout(initializeWhenReady, 500);
});

initializeWhenReady();

// --- HOTKEY LOGIC ---
document.addEventListener('keydown', (event) => {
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
    return;
  }

  video.playbackRate = newSpeed;
});