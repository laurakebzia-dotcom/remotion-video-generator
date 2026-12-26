import React from "react";
import {Composition, registerRoot} from "remotion";
import {MainVideo, calculateVideoMetadata} from "./video";

const Root = () => (
  <Composition
    id="MainVideo"
    component={MainVideo}
    durationInFrames={900}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{
      title: "IDE CERITA HARI INI",
      subtitle: "Buat video menarik langsung dari GitHub Actions.",
      accent: "#8B5CF6",
      durationSeconds: 30
    }}
    calculateMetadata={calculateVideoMetadata}
  />
);

registerRoot(Root);
