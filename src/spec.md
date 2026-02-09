# Specification

## Summary
**Goal:** Ensure the OFFSCRIPT’26 microsite audio reliably becomes audible when a user presses Play, with clear feedback when playback is blocked or muted.

**Planned changes:**
- Fix AudioControls behavior so a user-initiated Play action cannot result in a “playing but no sound” state (auto-unmute on Play if muted, or show an explicit muted indicator tied to Play).
- Harden the `useAudio` hook to handle `audio.play()` rejections: only set `isPlaying=true` on successful play, track errors, and surface a short English user-facing hint when playback is blocked/fails.
- Verify and standardize audio asset paths/availability for all referenced SFX/ambience files, ensuring URLs do not 404 and the frontend references valid locations.
- Add a single, consistent “sound enabled” gate across non-control SFX (scroll/intersection sounds) so they never attempt playback until the user enables sound at least once per session, while continuing to respect existing `prefers-reduced-motion` behavior.

**User-visible outcome:** On Intro and Landing, pressing Play produces audible sound (when device volume isn’t muted). If sound is muted or blocked, the UI clearly indicates what to do, and playback indicators match real audio state. Background SFX won’t spam blocked-play attempts until sound is enabled.
