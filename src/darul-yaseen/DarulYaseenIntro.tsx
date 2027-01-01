import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const GOLD = '#D8B56D';
const CREAM = '#F4EBDD';
const GREEN = '#071E19';

const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

const RevealText: React.FC<{ children: React.ReactNode; from: number; size: number; color?: string; weight?: number }> = ({ children, from, size, color = CREAM, weight = 600 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - from, fps, config: { damping: 18, stiffness: 95, mass: 0.8 } });
  const opacity = interpolate(frame, [from, from + 12], [0, 1], clamp);
  return <div style={{ opacity, transform: `translateY(${interpolate(progress, [0, 1], [38, 0])}px)`, color, fontSize: size, fontWeight: weight, letterSpacing: size > 60 ? -1.5 : 1, textAlign: 'center', lineHeight: 1.12 }}>{children}</div>;
};

export const DarulYaseenIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = 0.35 + Math.sin(frame / 23) * 0.08;
  const emblem = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 75 } });
  const outro = interpolate(frame, [790, 900], [1, 0.72], clamp);
  const showTagline = frame >= 300 && frame < 560;
  const showWebsite = frame >= 560;
  return (
    <AbsoluteFill style={{ backgroundColor: GREEN, color: CREAM, overflow: 'hidden', fontFamily: 'Georgia, Times New Roman, serif' }}>
      <AbsoluteFill style={{ opacity: glow, background: 'radial-gradient(ellipse at 50% 48%, #24513C 0%, #0B2A21 42%, #071E19 76%)' }} />
      <div style={{ position: 'absolute', inset: 28, border: '1px solid rgba(216,181,109,0.45)', borderRadius: 18 }} />
      <div style={{ position: 'absolute', inset: 45, border: '1px solid rgba(216,181,109,0.14)', borderRadius: 12 }} />
      {Array.from({ length: 18 }).map((_, i) => (
        <div key={i} style={{ position: 'absolute', width: 2, height: 2, borderRadius: 4, backgroundColor: GOLD, opacity: 0.2 + ((i % 4) * 0.12), left: `${8 + ((i * 37) % 84)}%`, top: `${10 + ((i * 29) % 80)}%`, transform: `scale(${1 + Math.sin(frame / 18 + i) * 0.6})` }} />
      ))}
      <div style={{ position: 'absolute', top: 0, left: '50%', width: 560, height: 560, border: '1px solid rgba(216,181,109,0.16)', borderRadius: '50%', transform: `translate(-50%, -58%) scale(${0.9 + emblem * 0.1})` }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', width: 310, height: 310, border: '1px solid rgba(216,181,109,0.2)', borderRadius: '50%', transform: `translate(-50%, -50%) rotate(${frame * 0.06}deg)` }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 22, padding: 80, transform: `scale(${outro})` }}>
        <div style={{ width: 92, height: 92, border: `2px solid ${GOLD}`, borderRadius: '50% 50% 12px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: GOLD, fontSize: 43, transform: `scale(${interpolate(emblem, [0, 1], [0.7, 1])}) rotate(${interpolate(emblem, [0, 1], [-12, 0])}deg)`, boxShadow: '0 0 42px rgba(216,181,109,0.12)' }}>
          <span style={{ transform: 'translateY(-2px)' }}>ي</span>
        </div>
        {frame < 300 && <RevealText from={24} size={76}>DARUL YASEEN</RevealText>}
        {frame < 300 && <RevealText from={52} size={22} color={GOLD} weight={400}>A PLACE OF KNOWLEDGE & REFLECTION</RevealText>}
        {showTagline && <>
          <RevealText from={310} size={56}>Knowledge. Values. Growth.</RevealText>
          <RevealText from={355} size={25} color={GOLD} weight={400}>A new digital presence for Darul Yaseen</RevealText>
        </>}
        {showWebsite && <>
          <RevealText from={570} size={28} color={GOLD} weight={400}>EXPLORE DARUL YASEEN</RevealText>
          <RevealText from={605} size={66}>darulyaseen.site</RevealText>
          <div style={{ marginTop: 12, padding: '14px 34px', border: `1px solid ${GOLD}`, borderRadius: 40, color: CREAM, fontFamily: 'Arial, sans-serif', fontSize: 18, letterSpacing: 3, opacity: interpolate(frame, [650, 680], [0, 1], clamp) }}>VISIT THE WEBSITE</div>
        </>}
      </div>
      <div style={{ position: 'absolute', bottom: 68, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 12, alignItems: 'center', opacity: interpolate(frame, [20, 60], [0, 0.8], clamp) }}>
        <div style={{ width: 34, height: 1, backgroundColor: GOLD }} />
        <div style={{ fontFamily: 'Arial, sans-serif', color: GOLD, fontSize: 12, letterSpacing: 4 }}>DARUL YASEEN</div>
        <div style={{ width: 34, height: 1, backgroundColor: GOLD }} />
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, height: 3, width: `${(frame / 899) * 100}%`, backgroundColor: GOLD, opacity: 0.8 }} />
    </AbsoluteFill>
  );
};
