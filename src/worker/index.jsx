import React from "react";
import {Composition, registerRoot} from "remotion";
import {WorkerShort, calculateWorkerMetadata} from "./video";

const WorkerRoot = () => (
  <Composition
    id="WorkerShort"
    component={WorkerShort}
    durationInFrames={3600}
    fps={60}
    width={1080}
    height={1920}
    calculateMetadata={calculateWorkerMetadata}
  />
);

registerRoot(WorkerRoot);
