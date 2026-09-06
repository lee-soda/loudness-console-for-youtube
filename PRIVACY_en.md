# Privacy Policy

Loudness Console for YouTube processes captured audio locally inside Chrome.

- Audio capture starts only after the user clicks the extension action or a measurement button in Studio.
- PCM samples are analyzed on the user's device with Web Audio and AudioWorklet.
- Audio samples are never uploaded, transmitted, sold, shared, or written to persistent storage.
- IndexedDB stores one-second numeric measurements, QC events, YouTube video metadata, selected profiles, timestamps, and session summaries.
- High-resolution FFT, waveform, and stereo point data remain in memory and are discarded after the session.
- Settings, window position, and sessions within the retention limit remain on the user's device until the user deletes them or removes the extension.
- Numeric history is limited to 8 hours and 10,000 QC events per session, with at most 200 recent sessions retained. Live metering continues after a limit is reached, but further persistence stops and the session is marked incomplete.
- HTML, CSV, and JSON reports are generated locally only when requested.
- Local diagnostics contain capture state transitions, dropped visualization counts, and messaging or storage errors. Video URLs and titles are excluded from diagnostics by default.
- The extension does not use telemetry or remote error collection. At 95% storage pressure or after a storage error, live metering continues while new numeric and QC logging stops and the session is marked incomplete.

YouTube host access is used only to identify the current video, read playback time, establish the 100% source reference, show the console, detect reliable live or advertising states, and restore the previous playback volume when capture stops.

Each capture is bound to the selected YouTube tab's top-level document. Closing the tab, navigating it to another website, or losing that document connection stops capture.

The extension contains no analytics SDK, advertising SDK, remotely executed code, or external audio processing service.

Copyright © 2026 Lee Soda. This is an independent project and is not affiliated
with or endorsed by YouTube or Google.
