HOMEFOODS — Video Assets Guide
==============================

Place your compressed homepage hero video file in this folder using the exact name below:

1. homefoods-hero.mp4 (and optional homefoods-hero.webm)
   - Purpose: Full-width muted looping homepage hero video
   - Aspect ratio: 16:9 (1920x1080 or 1280x720)
   - Duration: 12-20 seconds seamless loop
   - Visual sequence: Chekkalu -> Murukulu & Janthikalu -> Avakaya -> Bobbatlu & Sunnundalu -> Hampers
   - Recommended encoding: H.264 MP4, no audio track, faststart flag, <= 6-8 MB

After copying the MP4 (and optional WebM) file here, open:
  src/data/mediaConfig.js
and set `enabled: true` on `heroVideo`.
Until then, the website cleanly displays the hero poster image and curated
food photography reel with zero missing-file 404 errors.
