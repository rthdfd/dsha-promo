import React from 'react';
import {Composition} from 'remotion';
import {Promo, type PromoProps} from './Promo';
import {DURATION, FPS, HEIGHT, WIDTH} from './timeline';

export const Root: React.FC = () => {
  const reviewProps: PromoProps = {review: true};
  const masterProps: PromoProps = {review: false};

  return (
    <>
      <Composition
        id="DSHA-Beta-Review"
        component={Promo}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={reviewProps}
      />
      <Composition
        id="DSHA-Beta-Master"
        component={Promo}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={masterProps}
      />
    </>
  );
};
