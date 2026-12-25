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

## Approved light portfolio edit

This final pass uses the previous private centered master for the middle scenes and soundtrack. Keep both MP4s outside the public repository. Use Node 24, FFmpeg with libx264, ffprobe, and the Inter and Caveat fonts.

```bash
npm install --no-save --package-lock=false @napi-rs/canvas@0.1.100
bash scripts/render-centered-portfolio.sh ../YaseenDM_Portfolio_Light_Centered_Larger_FINAL.mp4 ../YaseenDM_Light_Portfolio_Motion.mp4
```

The script renders 79 opening frames and 70 closing frames with a single centered cutout. It retains frames 79 through 1061 of the previous master, removes the top progress strip and copies the audio. Output is 1132 frames at 24 fps. Use a fresh output path. The original Remotion studio composition remains available separately.
