# Loudness Console for YouTube

**V1.0 beta** · Copyright © 2026 Lee Soda

[English](README.md) | [한국어](README_ko.md) | [日本語](README_ja.md)

Loudness Console for YouTube is an independent Manifest V3 Chrome extension that measures decoded
audio from a YouTube tab and displays a professional loudness console over the
YouTube player. Audio data never leaves the browser.

## Project Status and AI Disclosure

This repository contains the V1.0 beta release. It was developed with the
assistance of AI coding tools. Lee Soda directs the product, reviews changes,
tests releases, and remains responsible for the published project.

## Features

- Click the extension icon on a YouTube watch page to detect the video, set the
  player to the 100% volume reference, capture the tab, and open the console.
- Clicking the icon outside YouTube opens Studio. A URL entered there opens a
  real YouTube tab and attaches the console without using an iframe.
- Measures Momentary, Short-term, and Integrated LUFS/LKFS, LRA, RMS, VU,
  Sample Peak, 4x FIR True Peak, PLR, and PSR.
- Switches without resetting the session between Expert mode and a Simple mode
  that shows the target, Short-term, Long-term, elapsed time, and a plain-language
  sound-level assessment with speech-content guidance.
- Provides a Continuous target graph, QC events, L/R True Peak, L/R 300ms
  RMS/VU rails, 1/3-octave RTA, 4096 FFT spectrogram, scope, and stereo
  goniometer.
- Continuous Loudness switches between a zoomable Linear view and a circular
  Radar view. Linear supports independent time/LU zoom, pan, fit, and live follow.
- The spectrogram uses a 20 Hz-20 kHz logarithmic axis and scrolls upward from
  the newest row. Six original themes apply across Overlay, Studio, PiP, and
  reports: Signal Graphite, Chromatic Noir, Studio Classic, Arctic Signal,
  Coral Circuit, and High Contrast.
- Separates the complete decoded output from the auxiliary Programme counter.
  Programme Loudness excludes only confidently detected YouTube ad intervals.
- Stores one-second measurements and events in IndexedDB. HTML, CSV, and JSON
  reports are generated locally; high-resolution visualization data is not saved.
- Supports moving, resizing, a full-page console toggle, fullscreen
  re-parenting, hiding the UI without stopping measurement, Stop with volume
  restoration, Document PiP, and Korean, English, and Japanese interfaces.

## Development Installation

```powershell
npm.cmd install
npm.cmd run build
```

1. Open `chrome://extensions` in Chrome.
2. Enable **Developer mode**.
3. Select **Load unpacked** and choose this project folder.
4. Open a YouTube watch page and click the extension icon.

`Alt+Shift+L` performs the same action as clicking the extension icon.

The extension icon has no popup. Clicking it again while measuring the same tab
only restores the hidden console. Starting measurement on another YouTube tab
finalizes the existing session, restores its original volume and mute state, and
moves capture to the new tab.

Recommended manual test video:

`https://www.youtube.com/watch?v=-rvoeSBd1u8&t=8220s`

## Development Commands

```powershell
npm.cmd run build
npm.cmd run typecheck
npm.cmd test
npm.cmd run lint:manifest
npm.cmd run release
```

`npm run smoke:chrome` checks the unpacked extension through CDP when the chosen
Chromium build permits command-line extension loading. Recent branded Google
Chrome builds may block this mode, so local verification should use manual
loading from `chrome://extensions`.

## Measurement Reference

The measurement reference is PCM decoded in the captured Chrome tab after
YouTube playback processing. The YouTube player and media element are set to
100% when measurement starts, while the previous listening level is reproduced
in the monitor branch. `Analysis Trim` affects only the analysis branch.

The extension cannot measure OS mixer gain, audio-driver DSP, spatial audio, DAC
output, or speaker output. It also cannot access the uploaded source before
YouTube processing or guarantee reliable identification of every advertisement
after future YouTube UI changes.

The engine implements K-weighting, 400ms blocks with 75% overlap, absolute and
relative gating, 3-second Short-term Loudness, LRA, and the published BS.1770 4x
polyphase FIR True Peak coefficients. Separate conformance validation using
licensed official test vectors is required before browser measurements can be
used as formal delivery certification.

## Standard Profiles

- ITU-R BS.1770-5 measurement only
- EBU R128 v5: `-23 LUFS`, `-1 dBTP`
- EBU R128 s2 original and adaptive streaming ranges
- ATSC A/85:2026 long-form Dialogue Anchor, short-form, and streaming workflows
- ARIB TR-B32: `-24 LKFS +/-1`, `-1 dBTP`
- SMPTE channel and calibration workflow classification
- YouTube platform reference separated from formal standards

ATSC long-form Dialogue Loudness remains `INCOMPLETE` until the user explicitly
marks Dialogue Anchor intervals. SMPTE is not represented as a fictional single
loudness target.

## Limitations

- Only one tab capture session can run at a time.
- Document PiP requires a user gesture and a supported desktop Chrome version.
- The extension does not assume channel order for multichannel browser audio.
  When three or more channels are exposed, individual values may be measured,
  but compliance is withheld until channel order is known.
- YouTube live and advertising states are detected on a best-effort basis from
  the DOM. Regression testing is required when the YouTube player UI changes.

## Legal and Attribution

- Copyright © 2026 Lee Soda. Source code is distributed under the MIT License.
- YouTube is a trademark of Google LLC. This independent project is not
  affiliated with, sponsored by, or endorsed by YouTube or Google.
- Standards and platform names are used only to identify compatibility,
  measurement methods, and reference targets. V1.0 beta is not a certified
  broadcast compliance instrument.
- Bundled open-source notices are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- See [PRIVACY_en.md](PRIVACY_en.md) for local data handling and
  [SECURITY.md](SECURITY.md) for private vulnerability reporting.
