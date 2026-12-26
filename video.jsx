import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export const calculateVideoMetadata = ({props}) => {
  const seconds = Math.max(10, Math.min(60, Number(props.durationSeconds) || 30));
  return {durationInFrames: seconds * 30};
};

export const MainVideo = ({title, subtitle, accent, durationSeconds}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const intro = spring({frame, fps, config: {damping: 16, stiffness: 90}});
  const titleY = interpolate(intro, [0, 1], [100, 0]);
  const titleOpacity = interpolate(frame, [0, 12, 30], [0, 0.4, 1], {
    extrapolateRight: "clamp"
  });
  const pulse = 1 + Math.sin(frame / 18) * 0.025;
  const outro = interpolate(
    frame,
    [durationInFrames - 24, durationInFrames - 1],
    [1, 0.75],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"}
  );

  const safeAccent = /^#[0-9A-Fa-f]{6}$/.test(accent) ? accent : "#8B5CF6";

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(145deg, #090B18 0%, #17152D 52%, #090B18 100%)",
        color: "white",
        fontFamily: "Arial, Helvetica, sans-serif",
        overflow: "hidden"
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 38%, ${safeAccent}55 0%, transparent 48%)`,
          opacity: 0.9
        }}
      />
      <div style={{
        position: "absolute", width: 760, height: 760, borderRadius: "50%",
        border: `2px solid ${safeAccent}55`, top: 160, left: 160,
        transform: `scale(${pulse})`, opacity: 0.6
      }} />
      <div style={{
        position: "absolute", width: 520, height: 520, borderRadius: "50%",
        border: `2px solid ${safeAccent}88`, top: 280, left: 280,
        transform: `scale(${1.08 - pulse / 10})`, opacity: 0.55
      }} />

      <div style={{
        position: "absolute", top: 150, left: 80, right: 80,
        display: "flex", justifyContent: "space-between",
        fontSize: 28, letterSpacing: 7, color: "#C9C5E8"
      }}>
        <span>STORY LAB</span><span>01 / 01</span>
      </div>

      <div style={{
        position: "absolute", top: "34%", left: 90, right: 90,
        transform: `translateY(${titleY}px) scale(${pulse})`,
        opacity: titleOpacity * outro,
        textAlign: "center"
      }}>
        <div style={{
          display: "inline-block", padding: "16px 28px",
          border: `2px solid ${safeAccent}`, borderRadius: 999,
          color: "#E9E5FF", fontSize: 25, letterSpacing: 5,
          marginBottom: 42
        }}>
          VIDEO GENERATOR
        </div>
        <div style={{
          fontSize: 92, lineHeight: 1.12, fontWeight: 900,
          textTransform: "uppercase", textShadow: `0 8px 35px ${safeAccent}66`,
          overflowWrap: "anywhere"
        }}>
          {title}
        </div>
        <div style={{
          margin: "46px auto 0", maxWidth: 820,
          fontSize: 39, lineHeight: 1.35, color: "#D8D5EA",
          fontWeight: 400
        }}>
          {subtitle}
        </div>
      </div>

      <div style={{
        position: "absolute", bottom: 170, left: 100, right: 100,
        height: 8, borderRadius: 10, background: "#FFFFFF22"
      }}>
        <div style={{
          width: `${(frame / durationInFrames) * 100}%`,
          height: "100%", borderRadius: 10, background: safeAccent
        }} />
      </div>
      <div style={{
        position: "absolute", bottom: 105, left: 100, right: 100,
        display: "flex", justifyContent: "space-between",
        color: "#A7A3C2", fontSize: 24, letterSpacing: 3
      }}>
        <span>REMOTION × GITHUB ACTIONS</span>
        <span>{durationSeconds}s</span>
      </div>
    </AbsoluteFill>
  );
};
