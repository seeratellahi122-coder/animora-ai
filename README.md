# Animora AI

Animora AI is a zero-PKR prototype that turns a user's idea into an AI-written storyboard, generated still images, and a short animated video preview.

## Current features

- AI-written story and scene directions through the Cloudflare Worker (Gemma model).
- AI-generated still images through the Cloudflare Worker (FLUX model).
- Urdu and English narration text with browser voice playback.
- Short animated WebM export using up to three generated still images and camera movement.
- A locally synthesized ambient audio track may be included in the exported video when browser audio recording is supported.
- Downloadable storyboard text.
- About, Contact/Feedback, Privacy Policy, and Terms pages.

## Important limitations

- Video output animates still images; it is not true AI-generated moving footage.
- Export format is WebM, not MP4.
- Browser speech narration is previewed separately and is not embedded in the exported video.
- Generated soundtrack is a simple synthesized tone, not a complete music track.
- Character consistency in generated images is not guaranteed and needs real-world testing.
- The site still needs complete browser, mobile, accessibility, and end-to-end testing before public launch.

## Project details

- Repository: https://github.com/seeratellahi122-coder/animora-ai
- Website: https://seeratellahi122-coder.github.io/animora-ai/
- Cloudflare Worker: https://animora-ai-worker.seeratellahi122.workers.dev/

## Remaining launch tasks

1. Test AI story generation in Urdu and English.
2. Test that scene images follow the story premise and keep characters consistent.
3. Test selected video durations, WebM playback and download in Chrome.
4. Investigate a genuinely free way to embed narration audio in exported videos.
5. Verify About, Contact, Privacy Policy, and Terms pages on the live GitHub Pages site.
6. Test layout on mobile and desktop, links, errors, and accessibility.
7. Only describe features as complete after they pass real-browser tests.

This project is intended to remain zero-investment. Do not add paid services or API dependencies without explicit approval.
