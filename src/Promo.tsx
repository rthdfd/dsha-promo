import React from 'react';
import {Audio} from '@remotion/media';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {CaptionTrack} from './CaptionTrack';
import {mediaManifest} from './media-manifest';
import {ReviewOverlay} from './ReviewOverlay';
import {
  SceneCapabilities,
  SceneEnd,
  SceneInstall,
  SceneLaunch,
  SceneOpening,
  SceneStack,
} from './Scenes';
import {narration, shots} from './timeline';

export type PromoProps = {
  review: boolean;
};

const Fade: React.FC<{duration: number; children: React.ReactNode; first?: boolean; last?: boolean}> = ({
  duration,
  children,
  first = false,
  last = false,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 15, Math.max(16, duration - 15), duration],
    [first ? 1 : 0, 1, 1, last ? 1 : 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

const ConditionalAudio: React.FC<{file: keyof typeof mediaManifest.audio; volume?: number}> = ({file, volume = 1}) => {
  if (!mediaManifest.audio[file]) return null;
  return <Audio src={staticFile(`audio/${file}`)} volume={volume} />;
};

export const Promo: React.FC<PromoProps> = ({review}) => {
  return (
    <AbsoluteFill style={{background: '#F4F6FA'}}>
      <Sequence from={shots[0].from} durationInFrames={shots[0].duration} premountFor={30}>
        <Fade duration={shots[0].duration} first><SceneOpening /></Fade>
      </Sequence>
      <Sequence from={shots[1].from} durationInFrames={shots[1].duration} premountFor={30}>
        <Fade duration={shots[1].duration}><SceneStack /></Fade>
      </Sequence>
      <Sequence from={shots[2].from} durationInFrames={shots[2].duration} premountFor={30}>
        <Fade duration={shots[2].duration}><SceneInstall review={review} /></Fade>
      </Sequence>
      <Sequence from={shots[3].from} durationInFrames={shots[3].duration} premountFor={30}>
        <Fade duration={shots[3].duration}><SceneLaunch review={review} /></Fade>
      </Sequence>
      <Sequence from={shots[4].from} durationInFrames={shots[4].duration} premountFor={30}>
        <Fade duration={shots[4].duration}><SceneCapabilities review={review} /></Fade>
      </Sequence>
      <Sequence from={shots[5].from} durationInFrames={shots[5].duration} premountFor={30}>
        <Fade duration={shots[5].duration} last><SceneEnd /></Fade>
      </Sequence>

      {mediaManifest.audio['bed.wav'] ? (
        <Sequence from={0}><ConditionalAudio file="bed.wav" volume={0.3} /></Sequence>
      ) : null}
      <Sequence from={1}><ConditionalAudio file="impact.wav" volume={0.7} /></Sequence>
      {[135, 360, 600, 795].map((from) => (
        <Sequence key={from} from={from}><ConditionalAudio file="transition.wav" volume={0.35} /></Sequence>
      ))}
      {[150, 180, 210, 240, 270].map((from) => (
        <Sequence key={from} from={from}><ConditionalAudio file="layer.wav" volume={0.35} /></Sequence>
      ))}
      <Sequence from={963}><ConditionalAudio file="success.wav" volume={0.55} /></Sequence>

      {narration.map((line) => (
        <Sequence key={line.file} from={line.from} durationInFrames={line.to - line.from}>
          <ConditionalAudio file={line.file} volume={1} />
        </Sequence>
      ))}

      <CaptionTrack review={review} />
      {review ? <ReviewOverlay /> : null}
    </AbsoluteFill>
  );
};
