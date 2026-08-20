import React from 'react';
import {useCurrentFrame} from 'remotion';
import {fontSans, palette} from './theme';
import {narration} from './timeline';

export const CaptionTrack: React.FC<{review: boolean}> = ({review}) => {
  const frame = useCurrentFrame();
  const item = narration.find((line) => frame >= line.from && frame < line.to);
  if (!item) return null;

  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 80,
        left: 290,
        right: 290,
        bottom: review ? 91 : 58,
        display: 'flex',
        justifyContent: 'center',
        textAlign: 'center',
        fontFamily: fontSans,
        fontSize: 34,
        fontWeight: 700,
        lineHeight: 1.45,
        color: palette.white,
        textShadow: '0 2px 12px rgba(0,0,0,0.72), 0 1px 2px rgba(0,0,0,0.9)',
      }}
    >
      <span
        style={{
          padding: '8px 20px 10px',
          borderRadius: 10,
          background: 'rgba(17,23,32,0.58)',
        }}
      >
        {item.text}
      </span>
    </div>
  );
};
