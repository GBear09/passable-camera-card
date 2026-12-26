# Changelog

All notable changes to **Passable Camera Card** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.6.0] - 2026-12-26

### Added
- **Instant Dual-Stream Popup Lens Switching**: The Live popup now keeps a warm muted standby `<webrtc-camera>` slot for the opposite SD lens (`wide` / `zoom`) when two-way audio and 4K are inactive, turning Wide ↔ Zoom toggles into an instant opacity swap with zero black flash or WebRTC renegotiation.
- **Compact Dashboard Card WebRTC Upgrade**: When `frigate_camera_entity` is configured and `<webrtc-camera>` is loaded, the compact dashboard card now streams muted `video`-only WebRTC directly from `go2rtc` (`*_sub` / `*_sub_2`) instead of Home Assistant's slower Reolink FLV/HLS `<ha-camera-stream>` path, with seamless handoff on lens toggle.

### Fixed
- **Two-Way Audio Backchannel Isolation**: Entering two-way audio (`_micEnabled`) immediately cancels standby pre-warming and tears down all other WebRTC slots so `*_talk` gets exclusive access to the camera's single ONVIF backchannel slot; leaving two-way audio tears down `*_talk` immediately. The lens toggle button is disabled while the mic is live.
- **Video-Ready Detection (`MutationObserver`)**: Replaced the fixed 100ms/400ms/1000ms listener retry timers with a recursive `<video>` lookup plus `MutationObserver` and bounded polling, so switching overlays clear as soon as the first frame plays instead of getting stuck for the 6-second fallback timeout.

## [1.5.1] - 2026-12-18

### Fixed
- **Fullscreen History Rail 230px Vertical Gap**: Overrode `.history-toggle-wrap.three-way`'s `flex: 1 1 230px` cascade inside `.history-fs-rail` (`flex: 0 0 auto !important;`) so the `Reviews` / `Events` / `Timeline` mode tabs no longer create a large dead gap above the date picker.
- **Fullscreen Rail & Vertical Timeline Space Optimization**: Tightened header, date row, clip list item, and action footer padding/heights to maximize scrollable space on landscape phones, and moved vertical timeline hour labels to the left with a wider `18px` recording/event bar and centered playhead.

## [1.5.0] - 2026-12-18

### Added
- **Fullscreen / Landscape Split-Screen History Browser**: Entering fullscreen on the History tab (via landscape phone rotation or the fullscreen button) now displays a collapsible right-side rail alongside the video player with `Reviews` / `Events` / `Timeline` mode tabs, date navigation + refresh, vertical scrollable review/event clip lists, quick playback actions (`Newer` / `Older`, speed, `Mark Read`, `Save`, `-10s` / `+10s`), and a vertical newest-first (`11:59pm` top → `12am` bottom) 24-hour Timeline scrubber.

### Fixed
- **History Action Bar Overflow on Mobile**: Replaced `flex-shrink: 0` on `.event-meta-actions` with `flex: 0 1 auto; min-width: 0; max-width: 100%;` and added `white-space: nowrap; flex-shrink: 0;` to `.meta-action-btn` so the `Timeline` and `Clip` buttons wrap cleanly onto a second row instead of overflowing off-screen.
- **Landscape Orientation Pseudo-Fullscreen Fallback**: Added missing `else this._pseudoFullscreen = true;` fallback in `_handleOrientationChange` and prevented re-triggering when already in pseudo-fullscreen.

## [1.4.2] - 2026-12-17

### Fixed
- **Timeline Controls Row Overflow**: Overrode `.action-btn`'s `width: 100%` with `width: auto` on the `-10s`, `1x`, and `+10s` buttons in `.timeline-controls` so the `1x` speed button no longer pushes `-10s` and `+10s` off-screen.

## [1.4.1] - 2026-12-17

### Fixed
- **3-Way History Toggle Height on Mobile**: Fixed CSS specificity on `.history-toggle-wrap.three-way` inside `@container (max-width: 500px)` and `@media (max-width: 480px)` so `flex-basis: 230px` does not expand vertically into a `230px`-tall button row when `.history-toolbar` stacks in column layout, and tightened `.history-toggle-btn` to `36px` height.

## [1.4.0] - 2026-12-17

### Added
- **Frigate Reviews Triage Mode**: Added a 3-way History mode toggle (`Reviews` / `Events` / `Timeline`) backed by `frigate/reviews/get`, with `Alerts`, `Detections`, `Unreviewed`, and object filters, GenAI title/summary display, and one-tap **Mark Reviewed / Unreviewed** (`frigate/reviews/viewed`).
- **Animated Event & Review Previews**: Scroller tiles display static WebP/JPEG thumbnails and upgrade to animated `review_preview.gif` / `event_preview.gif` on hover or selection, with automatic fallback.
- **Clip Review Controls**: Added **Previous / Next** clip stepping, **Playback Speed** cycling (`1x`, `2x`, `4x`, `0.5x`) across clips and Timeline, **Save / Retain Indefinitely** (`frigate/event/retain`) with `Saved` filter chip, and `<` / `>` day navigation buttons.
- **Timeline Recording Coverage Bar**: Queries `frigate/recordings/get` and `frigate/recordings/summary` to render continuous recorded-footage coverage spans on the Timeline track.

### Fixed
- **VOD Playback Resilience & Hour-Aligned Timeline**: Switched HLS entry points to `master.m3u8`, prioritized `hls.js` (`1.5.20`) with Bearer authorization before native HLS fallback, aligned Timeline VOD windows to hour boundaries for instant intra-hour scrubbing, and added automatic 502/503 bad-segment skip recovery with preview/MP4 fallback.

## [1.3.0] - 2026-12-02

### Changed
- **M3E Split-Track Sliders**: Upgraded horizontal sliders to M3E split-track geometry (16px track, 8px outer / 2px inner corners, 6px gap around 4px→2px vertical bar handle, `--md-sys-color-secondary-container` inactive track, 4px stop dot) while preserving all native input/change/drag logic.
- **M3E Switches**: Upgraded `.toggle-btn` to M3E 52×32px track with 2px `--md-sys-color-outline` border when off, `--m3-primary` fill when on, and 16px→24px→28px spring thumb morph.
- **M3E Connected Button Group**: Upgraded History mode toggle (`.history-toggle-wrap`) to transparent outer track with 2px gap, 8px inner corners, 9999px outer end-caps, and pill active morph.
- **M3 Snackbar & Outlined Date Input**: Converted `.toast` to bottom-aligned M3 Snackbar (`4px` radius, `--md-sys-color-inverse-surface` / `--md-sys-color-inverse-on-surface`) and `.date-picker-wrap` to M3 Outlined style (`transparent` bg, `1px` outline, `4px` radius, `40px` min-height).
- **MDI Icons, Ripples & Touch Targets**: Replaced inline Lucide stroke SVGs with `<ha-icon icon="mdi:...">`, removed non-M3 `backdrop-filter` from the settings modal scrim, and added `<ha-ripple>` + 32–44px+ touch targets across interactive buttons, tiles, and chips.

## [1.2.0] - 2026-12-01

### Changed
- **Material 3 Expressive (M3E) Design Overhaul**: Adopted full M3E `--m3-*` surface hierarchy, accent roles, harmonized semantic colors, shape scale, spring motion curves, `:focus-visible` focus rings, and `@media (prefers-reduced-motion: reduce)` support.
- **Select Sheet Header & Accessibility**: Moved the select popup close button to the leading left side as a `40×40px` circular `.close-button` (`mdi:close`) and added `Escape` key dismissal.
- **Surface Token Cleanup**: Replaced deprecated `--md-sys-color-surface-variant` and `--secondary-background-color` / hardcoded light-only fallbacks on neutral containers, tracks, chips, and controls with `--m3-surface` / `--m3-surface-high` / `--m3-surface-highest` and expressive corner-radius press morphs.
- **Resilient Lit Extraction & Grid Options**: Upgraded to 4-element Lit prototype extraction and added `getGridOptions()` for Home Assistant Sections view compatibility.

## [1.1.1] - 2026-11-19

### Fixed
- **Responsive History Toolbar & Mobile Alignment**: Replaced the non-wrapping History toolbar row with a container-aware responsive layout that stacks cleanly on narrow/phone viewports (`@container (max-width: 430px)` and `@media (max-width: 480px)`) so the Refresh button and date picker never overflow off-screen.
- **History Layout Polish**: Removed redundant horizontal padding inside `.content-area` (`filter-chips-row`, `history-controls-panel`, `timeline-controls`, and `timeline-legend`) so controls align flush with the video player and event metadata card, matched `.date-picker-wrap` and `.icon-pill-btn` height (`36px`), protected `.header-right` from shrinking, and trimmed extra `.history-player` bottom spacing.

## [1.1.0] - 2026-11-19

### Added
- **Pre/Post-Capture Event Clip Playback**: History events now play via Frigate's signed VOD HLS stream with configurable `clip_pre_capture` (default `5s`) and `clip_post_capture` (default `30s`), with automatic fallback to `clip.mp4`.
- **Event Filters & Metadata Bar**: Added object label filter chips, `In Zone` filter toggle, event duration badges, sub-label/zone captions, manual Refresh button, "Jump to Timeline", and full padded MP4 clip download link.
- **Live View Controls**: Added explicit Speaker Mute/Unmute button, Manual Fullscreen toggle, live `MIC LIVE · Speaker Muted` status banner, and optional `SD` / `4K` stream quality switcher.
- **Frigate Badge & Talk Stream Options**: Added `talk_stream_suffix` (for dedicated on-demand backchannel streams), `use_frigate_badges` (drives status badges from Frigate occupancy sensors + displays last recognized face), and `hide_mic` configuration options in YAML and the visual editor.

### Fixed
- **Two-Way Audio Stability & Guardrails**: Added `isSecureContext` / `getUserMedia` check with actionable HTTPS guidance, auto-switch from Zoom/4K to Wide talk stream when enabling the mic, and eliminated `updated()` unmute debounce starvation on background `hass` state updates.
- **Timeline Scrubbing & State Hygiene**: Seek natively within already-buffered VOD windows instead of reloading HLS on every scrub, default today's Timeline cursor to latest recordings instead of noon, preserve Timeline mode on date change, auto-hide PTZ/Guard buttons when absent, deduplicate the popup title header, fix zoom `0` falsy handling and stale slider values, and clean up all timers and dead sheet handlers.

## [1.0.7] - 2026-10-25

### Fixed
- Shared `AudioContext` across popup opens, cleared timers in `disconnectedCallback`, and guarded entity discovery.

## [1.0.6] - 2026-10-23

### Fixed
- **Two-Way Audio Acoustic Feedback Gating**: Automatically mute local video playback while the two-way talkback microphone (`_micEnabled`) is active to prevent acoustic feedback loops, and restore audio playback when the microphone is toggled off.
- **Popup Element Alignment**: Updated `browser_mod.popup` modal content type from legacy `custom:camera-card` to `custom:passable-camera-card`.

## [1.0.5] - 2026-10-02

### Changed
- **Local LitElement Extraction**: Replaced external unpkg CDN imports with local Home Assistant prototype extraction (`hui-entities-card`), enabling 100% offline and air-gapped operation.
- **Design System Alignment**: Standardized card header padding to 16px and title font size to 24px (`var(--ha-card-header-font-size, 24px)`).
- **Visual UI Editor**: Added static `getConfigElement()` wiring for the visual card editor in the Lovelace card picker.
- **Registry Metadata**: Added `documentationURL` linking to the repository in `window.customCards`.

## [1.0.4] - 2026-09-20

### Fixed
- Stream sizing and Frigate timeline playback improvements.
