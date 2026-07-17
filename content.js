// Function to build and inject the persistent speed indicator
function setupSpeedIndicator() {
  const video = document.querySelector('video');
  const playerContainer = document.querySelector('.html5-video-player');

  // If the video player isn't fully loaded yet, do nothing and wait for the next check
  if (!video || !playerContainer) return;

  // If our indicator already exists, we don't need to recreate it
  if (document.getElementById('yt-persistent-speed-indicator')) return;

  // 1. Create the indicator UI
  const indicator = document.createElement('div');
  indicator.id = 'yt-persistent-speed-indicator';
  
  // Style it to sit at the top left
  indicator.style.position = 'absolute';
  indicator.style.top = '60px'; // Set slightly lower to avoid overlapping YouTube's video title
  indicator.style.left = '20px';
  indicator.style.zIndex = '99999';
  indicator.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';
  indicator.style.color = '#fff';
  indicator.style.padding = '6px 12px';
  indicator.style.borderRadius = '4px';
  indicator.style.fontSize = '14px';
  indicator.style.fontWeight = 'bold';
  indicator.style.fontFamily = 'Roboto, Arial, sans-serif';
  indicator.style.pointerEvents = 'none'; // Ensures you can still click the video behind it
  
  // Match YouTube's native fade animation perfectly
  indicator.style.transition = 'opacity 0.25s cubic-bezier(0.0,0.0,0.2,1)';

  // Append it to YouTube's main player container
  playerContainer.appendChild(indicator);

  // 2. Function to update the text based on current speed
  const updateSpeedText = () => {
    indicator.textContent = `Speed: ${video.playbackRate.toFixed(2)}x`;
  };

  // Run it once immediately to set the initial text
  updateSpeedText();

  // 3. Listen to the video's native 'ratechange' event. 
  // This is better than putting it in the hotkey logic because it will also update 
  // if you change the speed using YouTube's built-in gear menu!
  video.addEventListener('ratechange', updateSpeedText);

  // 4. Inject a custom CSS rule to sync visibility with YouTube's controls
  const style = document.createElement('style');
  style.textContent = `
    /* When YouTube hides its controls, it adds .ytp-autohide. We use this to hide our indicator! */
    .html5-video-player.ytp-autohide #yt-persistent-speed-indicator {
      opacity: 0 !important;
    }
  `;
  document.head.appendChild(style);
}

// Because YouTube acts like a Single Page Application (it doesn't do full page reloads 
// when you click a new video), we use an interval to ensure our UI is always attached.
setInterval(setupSpeedIndicator, 1000);

// --- HOTKEY LOGIC ---
document.addEventListener('keydown', (event) => {
  const activeEl = document.activeElement;
  if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.isContentEditable)) {
    return;
  }

  const video = document.querySelector('video');
  if (!video) return;

  if (event.key === '[') {
    video.playbackRate = Math.max(0.25, video.playbackRate - 0.25);
  } else if (event.key === ']') {
    video.playbackRate = Math.min(16.0, video.playbackRate + 0.25);
  } else if (event.key === '\\') {
    video.playbackRate = 1.0;
  }
});