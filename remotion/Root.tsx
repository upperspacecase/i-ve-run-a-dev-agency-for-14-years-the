import React from "react";
import { Composition } from "remotion";
import { Demo, DEMO_DURATION, DEMO_FPS } from "./Demo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Demo"
        component={Demo}
        durationInFrames={DEMO_DURATION}
        fps={DEMO_FPS}
        width={1280}
        height={800}
      />
    </>
  );
};
