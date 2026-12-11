# Animora AI

Animora AI is a zero-investment prototype for turning story ideas into storyboard scenes, AI-generated still images, and short animated video previews.

## Current features

- Category-based storyboard builder with a beginning, challenge, action, turning point and resolution; scene count follows the selected video length. This is a structured template-based builder, not yet an AI-written story.
- AI scene image generation through the connected Cloudflare Worker.
- Browser voice-over preview using SpeechSynthesis (played separately).
- Short animated WebM export using up to three generated still images, with camera movement.
- A locally generated ambient instrumental soundtrack is mixed into the exported WebM when the browser supports Web Audio.
- Downloadable storyboard text.

## Current limitations

- The video is an animation of still images, not true AI-generated moving footage.
- Export format is WebM, not MP4.
- Browser voice-over preview is not embedded in the exported video.
- The soundtrack is a simple synthesized ambient tone, not a full music track.
- The live website and end-to-end video export still need a real-browser test.

## Project setup

- Repository: https://github.com/seeratellahi122-coder/animora-ai
- Image generation Worker: https://animora-ai-worker.seeratellahi122.workers.dev/

## Next development tasks

1. Test storyboard and image generation against the live Cloudflare Worker.
2. Connect a text-generation model to replace the current structured template-based storyboard with genuinely AI-written stories.
3. Test video export with audio in Chrome and verify playback/download.
4. Investigate a genuinely free text-to-speech option that can return audio for embedding in the video.
5. Improve soundtrack controls and scene timing.
6. Complete responsive, accessibility, and error-state checks before calling the site launch-ready.

This project is being built with a zero-PKR budget. Do not add paid services or API dependencies without explicit approval.
