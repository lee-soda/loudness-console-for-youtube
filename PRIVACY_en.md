# Privacy Policy

Last updated December 13, 2026

## Scope and single purpose

Loudness Console for YouTube measures decoded audio from a YouTube tab selected by the user and presents real-time loudness, peak, spectrum, waveform, and stereo analysis. It also lets the user review and export local measurement sessions. This is the extension's sole purpose.

Audio capture starts only after the user clicks the extension action, uses its keyboard shortcut, or starts a measurement from Studio. The extension does not capture microphone audio or audio from unrelated websites.

## Data handled locally

The extension handles the following data only as necessary to provide its measurement features:

- **Website content:** decoded audio from the selected YouTube tab; the video title, URL and video ID; playback time; live/DVR and advertising state; and player volume and mute state.
- **Browsing activity:** the URL, title and measurement time of YouTube videos that the user explicitly chooses to measure. The extension does not collect a general browsing history.
- **User activity:** playback pause, resume and timeline seek events, together with manually marked dialogue intervals, when they occur during a measurement session.
- **Measurement data:** one-second numeric loudness and peak readings, QC events, selected measurement profile, timestamps, session summary, language, theme and interface settings.

The extension does not request or collect names, email addresses, account identifiers, authentication information, payment information, health information, precise location or personal communications.

## Audio processing

PCM samples are analyzed on the user's device with Web Audio and a packaged AudioWorklet. Audio samples are never uploaded, transmitted to the developer or a third party, sold, shared, or written to persistent storage.

High-resolution FFT, waveform and stereo point data remain in memory for recent visualization and are discarded when the session ends. Captured audio is reconnected to Chrome's audio output only so playback remains audible during measurement.

## Local storage and retention

IndexedDB stores one-second numeric measurements, QC events, YouTube video metadata, selected profiles, timestamps and session summaries. `chrome.storage.local` stores interface preferences such as language, theme, preset and console position. `chrome.storage.session` keeps only the active capture state needed to recover safely from a service worker restart.

Numeric history is limited to 8 hours and 10,000 QC events per session, with at most 200 recent sessions retained. When a limit or storage-pressure threshold is reached, live metering continues but additional persistence stops and the session is marked incomplete.

Local data remains in the user's Chrome profile until the user deletes a session in Studio, clears the extension's local data, or removes the extension.

The optional Windows installer stores the helper and a list of allowed extension IDs under the current user account and registers the host with Chrome. This registration can remain after removing the extension. To remove it, stop sharing and run the installer with `--uninstall`.

## Reports and user-directed export

HTML, CSV and JSON reports are generated locally only when the user requests an export. Reports may contain the selected video's title and URL, playback timing, measurement values, events, settings and profile information. Exported files leave the extension only if the user chooses to move or share them.

Optional local diagnostics contain capture-state transitions, dropped visualization counts, and messaging or storage errors. Video URLs and titles are excluded from diagnostics by default.

## Data sharing and transmission

Measurements stay on the PC by default. The extension sends no user data to the developer or cloud services. It uses no telemetry, analytics SDKs, advertising SDKs, remote error collection or external audio-processing services.

Tablet sharing is off by default. When you select **Tablet view → Enable sharing**, Chrome uses the `nativeMessaging` permission to start the helper installed on your PC. Selecting **Download from GitHub** starts a download of the Windows helper installer from the project’s GitHub release. No readings are sent to GitHub.

The extension passes measurement status, elapsed time, loudness, peaks, RMS, correlation, units, thresholds, trim and a temporary stream identifier to the helper. It processes them in memory and serves a read-only display to devices on the same LAN with a valid link. It excludes audio, waveforms, video titles, URLs, video IDs and saved session history.

Hiding the console with **×** keeps sharing active. Choosing **Stop sharing**, ending measurement or closing the browser stops the helper and invalidates the link. The helper also exits after 15 seconds without updates. Pairing again replaces the previous link. HTTP on the PC's private IPv4 address (TCP port 47832) is unencrypted. Use only a trusted LAN and keep the QR code and link private. The tablet browser may retain the link in its history.

No user data is sold, used for advertising, used for creditworthiness or lending, or made available for human review by the developer.

## Permissions and website access

YouTube host access is limited to `https://www.youtube.com/*` and `https://m.youtube.com/*`. It is used to identify the selected video, read playback state, display the console, establish the 100% source-volume reference, detect reliable live or advertising states, and restore the previous volume and mute state when capture stops.

Each capture is bound to the selected YouTube tab's top-level document. Closing the tab, navigating it to another website, or losing that document connection stops capture.

## Limited Use commitment

Information received from Chrome APIs and YouTube pages is used only to provide or improve the extension's disclosed single purpose. The use of this information adheres to the Chrome Web Store User Data Policy, including the Limited Use requirements. Data is not transferred for unrelated purposes, personalized advertising, data brokerage, credit decisions or lending.

## Security and remote code

The extension's JavaScript, AudioWorklet, Preact, Lucide code and Pretendard font are included in the published package. The extension does not execute remotely hosted JavaScript or WebAssembly and does not use `eval()` or `new Function()`.

## Changes and contact

Material changes to these practices will be reflected in this policy and disclosed before the changed data handling begins. Questions may be submitted through the project's [GitHub Issues](https://github.com/lee-soda/loudness-console-for-youtube/issues). Do not include private audio, exported session data or other personal information in a public issue.

Copyright © 2026 Lee Soda. This is an independent project and is not affiliated with, sponsored by, or endorsed by YouTube or Google.
