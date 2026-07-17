# 🚀 Private YouTube Speed Controller

A lightweight, privacy-first Chrome extension that lets you control YouTube video playback speed using custom hotkeys. 

Many existing speed-controller extensions on the Chrome Web Store require broad permissions, track user data, or inject bloatware. This extension was built from scratch to do exactly one thing—change video speed—while guaranteeing **100% privacy**. It has zero analytics, zero tracking, and no communication with external servers.

## ✨ Features

*   **Custom Hotkeys:** Easily speed up, slow down, or reset the video without clicking through menus.
*   **Native-Feeling UI:** A sleek speed indicator sits at the top-left of the video player. It elegantly fades in and out, perfectly synced with YouTube's native player controls.
*   **No Limits:** Push past YouTube's standard 2.0x limit (supports up to Chrome's maximum of 16.0x speed).
*   **Zero Bloat:** Just two local files (`manifest.json` and `content.js`). No external libraries or trackers.

## ⌨️ Hotkeys

| Key | Action |
| :--- | :--- |
| `]` | Increase speed by **0.25x** |
| `[` | Decrease speed by **0.25x** |
| `\` | Reset speed to standard **1.0x** |

> **Note:** The hotkeys are automatically disabled when you are typing in the YouTube search bar or leaving a comment.

## 🛠️ Installation Guide

Because this is a private, custom extension, you will install it directly from your local machine using Chrome's Developer Mode.

1.  **Download the project:**
    *   Clone this repository or download the ZIP file and extract it to a folder on your computer (e.g., `YT-Speed-Controller`).
2.  **Open Chrome Extensions:**
    *   Type `chrome://extensions/` into your Chrome address bar and hit **Enter**.
3.  **Enable Developer Mode:**
    *   Toggle the **Developer mode** switch in the top-right corner of the page to **ON**.
4.  **Load the Extension:**
    *   Click the **Load unpacked** button in the top-left corner.
    *   Select the folder where you extracted the project files.
5.  **You're done!** 
    *   Open any YouTube video (refresh the page if you already have one open) and start using the hotkeys!

## 📂 File Structure

*   `manifest.json` - The configuration file required by Chrome (Manifest V3). Requests only the `activeTab` permission to interact with YouTube.
*   `content.js` - The javascript logic that listens for hotkeys, manipulates the HTML5 video player, and injects the UI indicator.

## 🤖 Acknowledgements

The code and documentation for this extension were generated in collaboration with **Gemini**, an AI assistant developed by Google, as a fun and practical exercise in building secure, privacy-first browser tools.

## 🛡️ Privacy Policy

This extension respects your privacy unconditionally. It does not collect, store, or transmit any personal data, browsing history, or usage statistics. All scripts run locally on your machine.