import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {fontMono, fontSans, palette} from './theme';

export const SceneShell: React.FC<{
  children: React.ReactNode;
  kicker?: string;
  title?: string;
  dark?: boolean;
}> = ({children, kicker, title, dark = false}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill
      style={{
        overflow: 'hidden',
        background: dark ? palette.dark : palette.bg,
        color: dark ? palette.white : palette.text,
        fontFamily: fontSans,
      }}
    >
      <div style={{position: 'absolute', inset: 0, opacity: 0.5, backgroundImage: `linear-gradient(${dark ? '#243041' : '#DDE4EE'} 1px, transparent 1px), linear-gradient(90deg, ${dark ? '#243041' : '#DDE4EE'} 1px, transparent 1px)`, backgroundSize: '64px 64px'}} />
      {(kicker || title) ? (
        <div style={{position: 'absolute', left: 112, top: 104, zIndex: 5, opacity: enter, transform: `translateY(${(1 - enter) * 22}px)`}}>
          {kicker ? <div style={{fontFamily: fontMono, color: dark ? '#7DA7F4' : palette.accent, fontSize: 19, fontWeight: 800, letterSpacing: 2.5}}>{kicker}</div> : null}
          {title ? <div style={{marginTop: 12, fontSize: 55, lineHeight: 1.12, fontWeight: 850, maxWidth: 930}}>{title}</div> : null}
        </div>
      ) : null}
      <div style={{position: 'absolute', inset: 0}}>{children}</div>
    </AbsoluteFill>
  );
};
