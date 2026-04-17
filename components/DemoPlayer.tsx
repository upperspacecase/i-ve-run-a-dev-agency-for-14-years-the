"use client";

import React from "react";
import { Player } from "@remotion/player";
import { Demo, DEMO_DURATION, DEMO_FPS } from "../remotion/Demo";

export default function DemoPlayer() {
  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "1280 / 800",
        borderRadius: 16,
        overflow: "hidden",
        border: "1px solid #E5E5E0",
        background: "#F5F5F0",
        boxShadow: "0 1px 2px rgba(10,10,10,0.04), 0 20px 60px rgba(10,10,10,0.08)",
      }}
    >
      <Player
        component={Demo}
        durationInFrames={DEMO_DURATION}
        fps={DEMO_FPS}
        compositionWidth={1280}
        compositionHeight={800}
        style={{ width: "100%", height: "100%" }}
        autoPlay
        loop
        controls={false}
      />
    </div>
  );
}
