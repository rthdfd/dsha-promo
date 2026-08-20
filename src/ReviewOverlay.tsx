import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {fontMono, fontSans, palette} from './theme';
import {FPS, getShotAt} from './timeline';

const pad = (value: number) => String(value).padStart(2, '0');

const timecode = (frame: number) => {
  const totalSeconds = Math.floor(frame / FPS);
  const frames = frame % FPS;
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
};

export const ReviewOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const shot = getShotAt(frame);

  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 100}}>
      <div
        style={{
          position: 'absolute',
          left: 34,
          top: 30,
          display: 'flex',
          gap: 12,
          alignItems: 'center',
          fontFamily: fontSans,
          fontSize: 18,
          letterSpacing: 0.8,
        }}
      >
        <span
          style={{
            color: palette.white,
            background: palette.err,
            borderRadius: 8,
            padding: '7px 12px',
            fontWeight: 800,
          }}
        >
          OFFLINE REVIEW
        </span>
        <span
          style={{
            color: palette.secondary,
            background: 'rgba(255,255,255,0.88)',
            border: `1px solid ${palette.line}`,
            borderRadius: 8,
            padding: '7px 12px',
            fontWeight: 700,
          }}
        >
          v0.1 · 临时配音 / 占位录屏
        </span>
      </div>

      <div
        style={{
          position: 'absolute',
          right: 44,
          top: 34,
          color: palette.err,
          fontFamily: fontMono,
          fontSize: 20,
          fontWeight: 800,
          letterSpacing: 2.5,
        }}
      >
        DRAFT · NOT FOR RELEASE
      </div>

      <div
        style={{
          position: 'absolute',
          left: 34,
          right: 34,
          bottom: 24,
          height: 44,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          borderRadius: 10,
          color: palette.white,
          background: 'rgba(17, 23, 32, 0.86)',
          fontFamily: fontMono,
          fontSize: 17,
          letterSpacing: 0.6,
        }}
      >
        <span>{shot.id} · {shot.label}</span>
        <span>{timecode(frame)} · 1920×1080 / 30fps</span>
      </div>
    </AbsoluteFill>
  );
};
