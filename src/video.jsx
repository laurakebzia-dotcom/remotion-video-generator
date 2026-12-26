import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export const calculateVideoMetadata = ({props}) => {
  const seconds = Math.max(10, Math.min(60, Number(props.durationSeconds) || 30));
  return {durationInFrames: seconds * 30};
};

const NARRATION = [
  "A young village farmer wheels 3 biodigester tanks toward 40 homes.",
  "She races firewood sellers beside the square, competing to cook 30 dinners for less.",
  "The chief laughs, “Three tanks cannot feed forty pots!” while neighbours chant, “That is hot air!”",
  "So she pours 2 sacks of manure and 200 litres into tank one.",
  "But firewood dealers sell out, while one tiny methane bubble rises from the tank.",
  "At 6 p.m., floodwaters cut the wood road, and dealers lose their carts.",
  "You see, microbes digest manure without oxygen, releasing methane that burns through pipes.",
  "Now 40 families get blue flames as the doubters stare at empty woodpiles."
];

const colors = {
  teal: "#2FAF9A",
  saffron: "#F2A51A",
  orange: "#E96B32",
  sky: "#82C7D9",
  ground: "#C6A66A",
  blue: "#5CB9FF"
};

const Character = ({kind = "farmer", x = 0, y = 0, scale = 1, pose = "stand"}) => {
  const isFarmer = kind === "farmer";
  const isChief = kind === "chief";
  const shirt = isFarmer ? colors.teal : isChief ? colors.saffron : colors.orange;
  const arm = pose === "push" ? "rotate(-24deg)" : "rotate(0deg)";
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: 160, height: 300,
      transform: `scale(${scale})`, transformOrigin: "bottom center"
    }}>
      <div style={{
        position: "absolute", left: 48, top: 0, width: 72, height: 72,
        borderRadius: "50%", background: "#B9825A", border: "7px solid #17202A"
      }}>
        {isFarmer && <div style={{position:"absolute", left:-12, top:-8, width:92, height:34, borderRadius:"50%", background:"#27211F", border:"7px solid #17202A"}} />}
        {isChief && <div style={{position:"absolute", left:8, bottom:-13, width:48, height:18, borderRadius:"50%", background:"#F7F1E8", border:"5px solid #17202A"}} />}
        <div style={{position:"absolute", left:17, top:34, width:7, height:7, borderRadius:"50%", background:"#17202A"}} />
        <div style={{position:"absolute", right:17, top:34, width:7, height:7, borderRadius:"50%", background:"#17202A"}} />
      </div>
      <div style={{
        position:"absolute", left:28, top:65, width:104, height:145,
        borderRadius:"48px 48px 18px 18px", background:shirt,
        border:"7px solid #17202A"
      }} />
      <div style={{
        position:"absolute", left:39, top:198, width:32, height:92,
        borderRadius:"12px", background:"#60412B", border:"7px solid #17202A"
      }} />
      <div style={{
        position:"absolute", right:39, top:198, width:32, height:92,
        borderRadius:"12px", background:"#60412B", border:"7px solid #17202A"
      }} />
      <div style={{
        position:"absolute", left:-12, top:82, width:48, height:104,
        borderRadius:"24px", background:shirt, border:"7px solid #17202A",
        transform:arm, transformOrigin:"top center"
      }} />
      <div style={{
        position:"absolute", right:-12, top:82, width:48, height:104,
        borderRadius:"24px", background:shirt, border:"7px solid #17202A",
        transform:arm, transformOrigin:"top center"
      }} />
    </div>
  );
};

const Tank = ({x, y, scale = 1, label}) => (
  <div style={{
    position:"absolute", left:x, top:y, width:170, height:230,
    transform:`scale(${scale})`, transformOrigin:"bottom center"
  }}>
    <div style={{position:"absolute", left:10, bottom:0, width:150, height:190, borderRadius:"70px 70px 24px 24px", background:"#77D3C2", border:"8px solid #17202A", boxShadow:"inset -18px 0 #45A895"}} />
    <div style={{position:"absolute", left:34, top:11, width:102, height:38, borderRadius:"50%", background:"#D7FFF3", border:"8px solid #17202A"}} />
    {label && <div style={{position:"absolute", left:54, top:105, fontSize:44, fontWeight:900, color:"#17202A"}}>{label}</div>}
  </div>
);

const WoodCart = ({x, y, scale = 1, empty = false}) => (
  <div style={{position:"absolute", left:x, top:y, width:310, height:180, transform:`scale(${scale})`}}>
    <div style={{position:"absolute", left:20, bottom:20, width:270, height:32, background:"#8B5A36", border:"7px solid #17202A", borderRadius:8}} />
    <div style={{position:"absolute", left:48, bottom:-2, width:42, height:42, borderRadius:"50%", background:"#333", border:"7px solid #17202A"}} />
    <div style={{position:"absolute", right:48, bottom:-2, width:42, height:42, borderRadius:"50%", background:"#333", border:"7px solid #17202A"}} />
    {!empty && [0,1,2,3,4].map(i => (
      <div key={i} style={{position:"absolute", left:42+i*44, bottom:58, width:38, height:86-i%2*10, borderRadius:18, background:i%2 ? "#A86B3F" : "#C18A54", border:"6px solid #17202A", transform:`rotate(${i%2 ? 12 : -8}deg)`}} />
    ))}
  </div>
);

const Village = ({flood = false}) => (
  <AbsoluteFill style={{background:`linear-gradient(180deg, ${colors.sky} 0%, #DDF1EF 55%, ${flood ? "#61AFC4" : colors.ground} 55%)`}}>
    <div style={{position:"absolute", left:-60, top:420, width:1200, height:420, background:"#81B95E", clipPath:"polygon(0 48%,16% 18%,31% 44%,48% 12%,68% 44%,84% 18%,100% 48%,100% 100%,0 100%)", opacity:.65}} />
    {[140,430,760].map((x,i) => (
      <div key={x} style={{position:"absolute", left:x, top:680+i*10, width:230, height:210, background:"#F1D29B", border:"8px solid #17202A", boxShadow:"inset -20px 0 #D9A96D"}}>
        <div style={{position:"absolute", left:40, top:-100, width:150, height:120, background:"#BD5E45", clipPath:"polygon(50% 0,100% 55%,100% 100%,0 100%,0 55%)", border:"8px solid #17202A"}} />
        <div style={{position:"absolute", left:85, bottom:0, width:58, height:85, background:"#6A4934", border:"7px solid #17202A", borderRadius:"28px 28px 0 0"}} />
      </div>
    ))}
  </AbsoluteFill>
);

const Scene = ({frame, duration, children, shake = 0}) => {
  const enter = interpolate(frame, [0, 8], [36, 0], {extrapolateLeft:"clamp", extrapolateRight:"clamp"});
  const exit = interpolate(frame, [duration-8, duration-1], [0, -28], {extrapolateLeft:"clamp", extrapolateRight:"clamp"});
  const wobble = shake ? Math.sin(frame/3)*shake : 0;
  return <div style={{position:"absolute", inset:0, transform:`translateY(${enter+exit+wobble}px)`}}>{children}</div>;
};

export const MainVideo = ({durationSeconds = 30}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const sceneLength = Math.floor(durationInFrames / 8);
  const sceneIndex = Math.min(7, Math.floor(frame / sceneLength));
  const localFrame = frame - sceneIndex * sceneLength;
  const progress = frame / durationInFrames;
  const pulse = 1 + Math.sin(frame/12)*0.025;

  return (
    <AbsoluteFill style={{fontFamily:"Arial, Helvetica, sans-serif", overflow:"hidden", color:"#17202A"}}>
      {sceneIndex === 0 && <Scene frame={localFrame} duration={sceneLength}>
        <Village />
        <Tank x={220} y={980} scale={.85} />
        <Tank x={440} y={980} scale={.85} />
        <Tank x={660} y={980} scale={.85} />
        <Character kind="farmer" x={80+localFrame*3} y={1190} scale={1.15} pose="push" />
        <div style={{position:"absolute", right:70, top:130, fontSize:72, fontWeight:900, background:"#FFFFFFCC", border:"8px solid #17202A", borderRadius:24, padding:"12px 24px"}}>40</div>
        <div style={{position:"absolute", left:70, top:120, fontSize:72, fontWeight:900, background:"#FFFFFFCC", border:"8px solid #17202A", borderRadius:24, padding:"12px 24px"}}>3</div>
      </Scene>}

      {sceneIndex === 1 && <Scene frame={localFrame} duration={sceneLength}>
        <Village />
        <div style={{position:"absolute", left:0, right:0, top:1320, height:12, background:"#17202A"}} />
        <Character kind="farmer" x={80+localFrame*2} y={1180} scale={1.05} pose="push" />
        <WoodCart x={700-localFrame*2} y={1230} scale={.9} />
        <Character kind="dealer" x={590-localFrame*2} y={1180} scale={.85} pose="push" />
        <Character kind="dealer" x={850-localFrame*2} y={1180} scale={.85} pose="push" />
        <div style={{position:"absolute", left:420, top:140, fontSize:68, fontWeight:900, background:"#FFFFFFCC", border:"8px solid #17202A", borderRadius:24, padding:"12px 24px"}}>30</div>
      </Scene>}

      {sceneIndex === 2 && <Scene frame={localFrame} duration={sceneLength} shake={localFrame>35 ? 2 : 0}>
        <Village />
        <Tank x={40} y={1050} scale={.75} />
        <Tank x={220} y={1050} scale={.75} />
        <Character kind="chief" x={500} y={1120} scale={1.12} />
        <div style={{position:"absolute", left:655, top:1080, width:18, height:220, background:"#8B5A36", border:"7px solid #17202A", transform:"rotate(8deg)"}} />
        <Character kind="farmer" x={760} y={1120} scale={1.05} />
        <Character kind="dealer" x={100} y={1180} scale={.82} />
        <Character kind="dealer" x={260} y={1180} scale={.82} />
      </Scene>}

      {sceneIndex === 3 && <Scene frame={localFrame} duration={sceneLength}>
        <Village />
        <Tank x={320} y={720} scale={1.45} />
        {[0,1].map(i => <div key={i} style={{position:"absolute", left:90+i*120, top:1220, width:110, height:140, borderRadius:"18px", background:"#8B6A43", border:"8px solid #17202A", transform:`rotate(${i?8:-8}deg)`}} />)}
        <div style={{position:"absolute", right:70, top:1120, width:170, height:260, borderRadius:"24px", background:"#65A8C8", border:"8px solid #17202A"}}><div style={{position:"absolute", left:-50, top:30, width:56, height:35, background:"#65A8C8", border:"8px solid #17202A", borderRadius:20}} /></div>
        <div style={{position:"absolute", right:135, top:1050, fontSize:54, fontWeight:900, background:"#FFFFFFCC", border:"7px solid #17202A", borderRadius:18, padding:"8px 14px"}}>200</div>
        <Character kind="farmer" x={760} y={1260} scale={.72} pose="push" />
      </Scene>}

      {sceneIndex === 4 && <Scene frame={localFrame} duration={sceneLength}>
        <Village />
        <Tank x={130} y={900} scale={1.15} />
        <div style={{position:"absolute", left:330, top:1090, width:220, height:18, background:"#D7FFF3", border:"6px solid #17202A", borderRadius:12}} />
        {[0,1,2].map(i => <div key={i} style={{position:"absolute", left:290-i*24, top:1040-i*55, width:34+i*5, height:34+i*5, borderRadius:"50%", background:"#D7FFF3", border:"6px solid #17202A", opacity:.7+i*.1}} />)}
        <WoodCart x={650} y={1240} scale={.75} empty />
        <Character kind="farmer" x={20} y={1180} scale={.92} />
        <Character kind="dealer" x={800} y={1180} scale={.82} />
        <Character kind="dealer" x={940} y={1180} scale={.82} />
      </Scene>}

      {sceneIndex === 5 && <Scene frame={localFrame} duration={sceneLength} shake={4}>
        <Village flood />
        <WoodCart x={500+localFrame*2} y={1240} scale={.75} />
        <Character kind="dealer" x={380+localFrame*2} y={1180} scale={.82} />
        <Character kind="dealer" x={730+localFrame*2} y={1180} scale={.82} />
        <div style={{position:"absolute", left:0, right:0, bottom:0, height:520, background:"#62B2C8EE", borderTop:"10px solid #17202A"}} />
        {[0,1,2,3,4,5].map(i => <div key={i} style={{position:"absolute", left:i*210-localFrame*3, bottom:430-(i%2)*80, width:190, height:18, borderRadius:"50%", border:"7px solid #DDEFF5", transform:"rotate(-8deg)"}} />)}
        <div style={{position:"absolute", left:80, top:180, fontSize:64, fontWeight:900, background:"#FFFFFFCC", border:"8px solid #17202A", borderRadius:24, padding:"12px 24px"}}>6 p.m.</div>
      </Scene>}

      {sceneIndex === 6 && <Scene frame={localFrame} duration={sceneLength}>
        <Village />
        <Tank x={80} y={720} scale={1.4} />
        <div style={{position:"absolute", left:360, top:1120, width:420, height:38, borderRadius:20, background:"#D7FFF3", border:"8px solid #17202A", transform:"rotate(-4deg)"}} />
        <div style={{position:"absolute", left:700, top:1180, width:220, height:90, borderRadius:"50px", background:"#757575", border:"8px solid #17202A"}} />
        <div style={{position:"absolute", left:735, top:1090, width:150, height:130, borderRadius:"20px 20px 70px 70px", background:"#34495E", border:"8px solid #17202A"}} />
        {[0,1,2].map(i => <div key={i} style={{position:"absolute", left:760+i*42, top:980-i*20, width:70, height:120, borderRadius:"60% 40% 60% 40%", background:"#55C7FF", border:"5px solid #17202A", transform:`scale(${.7+i*.15}) rotate(12deg)`}} />)}
        <Character kind="farmer" x={430} y={1280} scale={.72} pose="push" />
      </Scene>}

      {sceneIndex === 7 && <Scene frame={localFrame} duration={sceneLength}>
        <Village />
        {[0,1,2,3,4].map(i => <div key={i} style={{position:"absolute", left:70+i*190, bottom:410, width:130, height:130, borderRadius:"18px", background:"#34495E", border:"8px solid #17202A"}}><div style={{position:"absolute", left:30, top:-100, width:70, height:110, borderRadius:"60% 40% 60% 40%", background:"#55C7FF", border:"5px solid #17202A", transform:`scale(${pulse})`}} /></div>)}
        <Character kind="farmer" x={450} y={1230} scale={.85} />
        <Character kind="chief" x={820} y={1230} scale={.82} />
        <WoodCart x={780} y={1450} scale={.6} empty />
        <Character kind="dealer" x={80} y={1450} scale={.68} />
        <Character kind="dealer" x={230} y={1450} scale={.68} />
        <div style={{position:"absolute", left:70, top:130, fontSize:70, fontWeight:900, background:"#FFFFFFCC", border:"8px solid #17202A", borderRadius:24, padding:"12px 24px"}}>40</div>
      </Scene>}

      <div style={{position:"absolute", left:0, right:0, bottom:0, height:18, background:"#FFFFFF55"}}>
        <div style={{width:`${progress*100}%`, height:"100%", background:colors.teal}} />
      </div>
      <Audio src={staticFile("narration.wav")} />
    </AbsoluteFill>
  );
};
