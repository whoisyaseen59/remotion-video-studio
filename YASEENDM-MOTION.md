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
