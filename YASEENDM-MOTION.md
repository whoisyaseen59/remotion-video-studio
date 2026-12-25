# YaseenDM Motion Portfolio

A 47.33-second, 1280 × 720 motion-graphics portfolio with 18 distinctly composed scenes, a transparent portrait, and frame-driven camera motion. No catalog artwork is used. The profile photo is the user's supplied portrait, background removed. UI is a custom implementation inspired by 21st.dev concepts (orbiting circles, feature bento grids, terminal bento and animated tabs). RemotionUI's installed primitives are included in `src/remotion/` and used for orbit, staggered text, tracking, counter, progress bar, line chart, funnel, light sweep and dynamic grid.

```bash
npm ci
npx remotion studio src/index.ts
npx remotion render src/motion-portfolio-entry.tsx YaseenDMMotionPortfolio output/YaseenDM_Motion_Portfolio.mp4
```

The default GitHub composition renders silently. For the same background audio as the private delivered edit, supply an authorized soundtrack at `public/yaseen-motion/soundtrack.m4a` and render with `--props='{"withSoundtrack":true}'`. The user-provided reference audio is not committed to this public repository.

Charts, test views, shop UI, and workflows are demonstrative visualizations, not reporting of client campaign results. The composition retains upstream studio projects.

Component references:
- https://remotionui.com/docs/components/browse
- https://21st.dev/@abushaidislam7/components/orbiting-circles
- https://dev.21st.dev/@dharunkumar290/components/feature-bento
- https://mcp.21st.dev/@dhileepkumargm/components/terminal-bento-grid

## Muhammad Yaseen light portfolio

Use this command for the current 15-scene version. It renders every frame directly from the local portrait, text and vector artwork. The earlier studio composition above remains available separately.

Requirements include Node 24, bash, FFmpeg with libx264, ffprobe, Inter and Caveat fonts. Install the drawing dependency without changing the studio lockfile.

```bash
npm install --no-save --package-lock=false @napi-rs/canvas@0.1.100
bash scripts/render-centered-portfolio.sh - ../silent-preview.mp4
bash scripts/render-centered-portfolio.sh ../YaseenDM_Light_Portfolio_Motion.mp4 ../YaseenDM_Muhammad_Yaseen_Portfolio.mp4
```

The first command after installation renders with silence. The second uses only the previous MP4's audio. Keep the private audio and output files outside the public repository. Use fresh output paths.

Edit the greeting and closing in scripts/portrait-motion.cjs. Edit the names, sample campaign and scene boundaries in scripts/portfolio-story.cjs. The story follows attention (clicks), interest (ventures and channels), desire (a sample lesson booking and follow-up), and action (visit the website). The venture marks are decorative graphics. The A/B test and funnel are illustrative.

Output is 1280 × 720 at 24 fps with 1132 frames. The script checks the frame count and decodes the finished video. To review one frame per scene:

```bash
node scripts/portfolio-story.cjs --preview | ffmpeg -f rawvideo -pix_fmt rgba -s 1280x720 -i - -vf 'scale=384:216,tile=3x5' -frames:v 1 ../scene-review.png
```
