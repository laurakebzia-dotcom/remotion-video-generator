import React from "react";
import { Composition, registerRoot } from "remotion";
import { MainVideo, calculateVideoMetadata } from "./video";

const Root = () => (
  <Composition
    id="MainVideo"
    component={MainVideo}
    durationInFrames={1800}
    fps={60}
    width={1080}
    height={1920}
    defaultProps={{
      title: "KOTORAN YANG MENYALA",
      subtitle: "Kisah biodigester desa.",
      accent: "#2FAF9A",
      durationSeconds: 30
    }}
    calculateMetadata={calculateVideoMetadata}
  />
);

registerRoot(Root);
