import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {YaseenMotionPortfolio, MOTION_FRAMES} from './YaseenMotionPortfolio';
registerRoot(()=> <Composition id="YaseenDMMotionPortfolio" component={YaseenMotionPortfolio} durationInFrames={MOTION_FRAMES} fps={30} width={1280} height={720} defaultProps={{withSoundtrack:false}}/>);
