import React from "react";
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig} from "remotion";

const C = {
  ink:"#080D18",
  dark:"#10182A",
  panel:"#1A2A48",
  blue:"#3D79FF",
  cyan:"#62D7FF",
  white:"#F4F7FF",
  steel:"#AEB9CC",
  orange:"#FFB04A",
  green:"#39D5A7"
};

const Stickman = ({x=0,y=0,scale=1,flip=false,color=C.steel,action="idle",accent=C.blue,tick=0}) => {
  const walk = action === "walk";
  const run = action === "run";
  const pump = action === "pump";
  const move = walk || run ? Math.sin(tick/8) : 0;
  const armA = pump ? -42 : walk ? 28*move : run ? 52*move : -8;
  const armB = pump ? 42 : walk ? -28*move : run ? -52*move : 8;
  const legA = run ? 48*move : walk ? 30*move : 12;
  const legB = run ? -48*move : walk ? -30*move : -12;
  return (
    <div style={{position:"absolute",left:x,top:y,width:200,height:360,transform:`scale(${scale}) scaleX(${flip?-1:1})`,transformOrigin:"bottom center"}}>
      <div style={{position:"absolute",left:70,top:18,width:78,height:78,borderRadius:"50%",background:C.white,border:`8px solid ${C.ink}`,boxShadow:`8px 10px 0 ${C.ink}55`}}>
        <div style={{position:"absolute",left:16,top:-13,width:62,height:23,borderRadius:"16px 16px 5px 5px",background:accent,border:`7px solid ${C.ink}`,transform:"rotate(-8deg)"}}/>
        <div style={{position:"absolute",left:18,top:31,width:8,height:8,borderRadius:"50%",background:C.ink}}/>
        <div style={{position:"absolute",right:18,top:31,width:8,height:8,borderRadius:"50%",background:C.ink}}/>
      </div>
      <div style={{position:"absolute",left:106,top:91,width:12,height:150,borderRadius:8,background:C.ink,transform:`rotate(${walk||run?7*move:0}deg)`,transformOrigin:"top center"}}/>
      <div style={{position:"absolute",left:112,top:104,width:12,height:118,borderRadius:8,background:color,border:"5px solid "+C.ink,transform:`rotate(${armA}deg)`,transformOrigin:"top center"}}/>
      <div style={{position:"absolute",left:112,top:104,width:12,height:118,borderRadius:8,background:color,border:"5px solid "+C.ink,transform:`rotate(${armB}deg)`,transformOrigin:"top center"}}/>
      <div style={{position:"absolute",left:106,top:223,width:12,height:118,borderRadius:8,background:color,border:"5px solid "+C.ink,transform:`rotate(${legA}deg)`,transformOrigin:"top center"}}/>
      <div style={{position:"absolute",left:106,top:223,width:12,height:118,borderRadius:8,background:color,border:"5px solid "+C.ink,transform:`rotate(${legB}deg)`,transformOrigin:"top center"}}/>
    </div>
  );
};

const Sign = ({x,y,text,color=C.white,scale=1}) => (
  <div style={{position:"absolute",left:x,top:y,transform:`scale(${scale})`,padding:"10px 18px",borderRadius:10,background:color,border:`7px solid ${C.ink}`,color:C.ink,fontSize:42,fontWeight:900,boxShadow:`10px 12px 0 ${C.ink}66`,zIndex:20}}>{text}</div>
);

const Tank = ({x,y,scale=1,label,glow=0}) => (
  <div style={{position:"absolute",left:x,top:y,width:260,height:300,transform:`scale(${scale})`}}>
    <div style={{position:"absolute",left:42,bottom:20,width:176,height:230,borderRadius:"90px 90px 28px 28px",background:`linear-gradient(135deg,#9EB7D5 0%,#667FA1 100%)`,border:`9px solid ${C.ink}`,boxShadow:`${glow?`0 0 50px ${C.cyan}`:"12px 14px 0 "+C.ink+"55"}`}}>
      <div style={{position:"absolute",left:38,top:-32,width:100,height:38,borderRadius:"50%",background:"#C7D7EA",border:`9px solid ${C.ink}`}}/>
    </div>
    {label && <Sign x={82} y={110} text={label} scale={.85}/>}
  </div>
);

const WoodCart = ({x,y,scale=1,empty=false}) => (
  <div style={{position:"absolute",left:x,top:y,width:390,height:190,transform:`scale(${scale})`}}>
    <div style={{position:"absolute",left:25,bottom:38,width:320,height:28,borderRadius:8,background:C.orange,border:`7px solid ${C.ink}`}}/>
    <div style={{position:"absolute",left:60,bottom:-2,width:52,height:52,borderRadius:"50%",background:C.steel,border:`8px solid ${C.ink}`}}/>
    <div style={{position:"absolute",right:60,bottom:-2,width:52,height:52,borderRadius:"50%",background:C.steel,border:`8px solid ${C.ink}`}}/>
    {!empty && [0,1,2,3,4,5].map(i=><div key={i} style={{position:"absolute",left:45+i*46,bottom:70,width:38,height:90-i%2*14,borderRadius:18,background:i%2?"#C47B3A":"#D99B5A",border:`6px solid ${C.ink}`,transform:`rotate(${i%2?14:-12}deg)`}}/>)}
  </div>
);

const SceneBg = ({flood=false,street=false}) => (
  <AbsoluteFill style={{background:`linear-gradient(180deg,#081127 0%,#14284A 62%,${flood?"#1C5B75":"#263A5E"} 62%,${flood?"#25739A":"#1A2D4B"} 100%)`}}>
    <div style={{position:"absolute",left:0,right:0,top:0,height:1050,background:"linear-gradient(90deg,#07102055 1px,transparent 1px),linear-gradient(180deg,#07102055 1px,transparent 1px)",backgroundSize:"90px 90px",transform:"perspective(700px) rotateX(12deg)"}}/>
    {[100,420,740].map((x,i)=><div key={x} style={{position:"absolute",left:x,top:510+i*10,width:250,height:330,background:"#263C62",border:`10px solid ${C.ink}`,boxShadow:`18px 20px 0 ${C.ink}55`}}>
      <div style={{position:"absolute",left:-15,top:-110,width:280,height:150,background:"#314B79",clipPath:"polygon(50% 0,100% 58%,100% 100%,0 100%,0 58%)",border:`10px solid ${C.ink}`}}/>
      <div style={{position:"absolute",left:85,bottom:0,width:90,height:140,borderRadius:"45px 45px 0 0",background:"#0B1323",border:`8px solid ${C.ink}`}}/>
    </div>)}
    {street && <div style={{position:"absolute",left:-100,right:-100,bottom:250,height:380,background:"linear-gradient(180deg,#26364F,#101827)",borderTop:`10px solid ${C.ink}`,transform:"skewX(-8deg)"}}/>}
  </AbsoluteFill>
);

const Crowd = ({count=5,start=0,y=1460,scale=.7,flip=false}) => (
  <>
    {Array.from({length:count}).map((_,i)=><Stickman key={i} x={start+i*165} y={y} scale={scale} flip={flip} action={i%2?"walk":"idle"} color={i%3===0?C.orange:C.steel} accent={i%3===0?C.orange:C.blue}/>)}
  </>
);

export const calculateVideoMetadata = ({props}) => {
  const seconds = Math.max(10,Math.min(60,Number(props.durationSeconds)||30));
  return {durationInFrames:seconds*60};
};

export const MainVideo = ({durationSeconds=30}) => {
  const frame = useCurrentFrame();
  const {durationInFrames,fps}=useVideoConfig();
  const sceneLength=Math.floor(durationInFrames/8);
  const scene=Math.min(7,Math.floor(frame/sceneLength));
  const local=frame-scene*sceneLength;
  const progress=frame/durationInFrames;
  const enter=interpolate(local,[0,10],[55,0],{extrapolateRight:"clamp"});
  const exit=interpolate(local,[sceneLength-10,sceneLength-1],[0,-55],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const kick=1+Math.sin(local/8)*.018;

  return (
    <AbsoluteFill style={{fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden",background:C.ink}}>
      <div style={{position:"absolute",inset:0,transform:`translateY(${enter+exit}px) scale(${kick})`}}>
        {scene===0 && <>
          <SceneBg street/>
          <Tank x={160} y={820} scale={.8}/>
          <Tank x={420} y={820} scale={.8}/>
          <Tank x={680} y={820} scale={.8}/>
          <Stickman x={40+local*2.2} y={1180} scale={1.15} action="walk" color={C.green} accent={C.green}/>
          <Sign x={90} y={170} text="3 TANKS"/>
          <Sign x={790} y={320} text="40 HOMES" scale={.9}/>
          <Crowd count={4} start={700} y={1280} scale={.58}/>
        </>}
        {scene===1 && <>
          <SceneBg street/>
          <Stickman x={120+local*2} y={1220} scale={1.1} action="run" color={C.green} accent={C.green}/>
          <Stickman x={760-local*1.7} y={1220} scale={.95} action="run" accent={C.orange} color={C.orange}/>
          <Stickman x={900-local*1.7} y={1220} scale={.95} action="run" accent={C.orange} color={C.orange}/>
          <WoodCart x={700-local*1.7} y={1460} scale={.8}/>
          <Sign x={430} y={300} text="30 DINNERS"/>
        </>}
        {scene===2 && <>
          <SceneBg street/>
          <Stickman x={430} y={1120} scale={1.12} accent={C.orange} color={C.orange}/>
          <Stickman x={720} y={1120} scale={1.05} action="pump" color={C.green} accent={C.green}/>
          <Crowd count={4} start={40} y={1280} scale={.62}/>
          <Sign x={250} y={220} text="3 TANKS?" scale={.85}/>
          <Sign x={710} y={540} text="HOT AIR" scale={.85}/>
        </>}
        {scene===3 && <>
          <SceneBg street/>
          <Tank x={180} y={680} scale={1.35} label="200" glow={0}/>
          <Stickman x={690} y={1120} scale={1.08} action="pump" color={C.green} accent={C.green}/>
          {[0,1].map(i=><div key={i} style={{position:"absolute",left:70+i*170,top:1280-i*20,width:150,height:210,borderRadius:"22px",background:"#AA8057",border:`9px solid ${C.ink}`,transform:`rotate(${i?12:-12}deg)`,boxShadow:"12px 15px 0 "+C.ink+"55"}}/>)}
          <Sign x={730} y={280} text="2 SACKS"/>
        </>}
        {scene===4 && <>
          <SceneBg street/>
          <Tank x={100} y={760} scale={1.2} glow={1}/>
          {[0,1,2,3,4].map(i=><div key={i} style={{position:"absolute",left:350+i*18,top:970-i*70,width:38+i*4,height:38+i*4,borderRadius:"50%",background:C.cyan,border:`6px solid ${C.ink}`,boxShadow:`0 0 ${25+i*8}px ${C.cyan}`,opacity:.35+i*.12}}/>)}
          <WoodCart x={660} y={1380} scale={.7} empty/>
          <Stickman x={420} y={1180} scale={0.85} action="idle" color={C.green} accent={C.green} tick={local}/>
          <Crowd count={3} start={760} y={1500} scale={0.55} flip/>
          <Sign x={490} y={260} text="SOLD OUT"/>
        </>}
        {scene===5 && <>
          <SceneBg flood street/>
          <div style={{position:"absolute",left:-150,right:-150,bottom:0,height:760,background:"linear-gradient(180deg,#277D9E,#12304C)",borderTop:`12px solid ${C.ink}`,transform:`translateX(${Math.sin(local/12)*25}px)`}}/>
          {[0,1,2,3,4,5].map(i=><div key={i} style={{position:"absolute",left:i*220-local*2.2,bottom:470-(i%2)*100,width:250,height:24,borderRadius:"50%",border:`9px solid ${C.cyan}`,opacity:.8}}/>)}
          <Stickman x={250} y={1120} scale={.95} action="run" accent={C.orange} color={C.orange}/>
          <Stickman x={520} y={1120} scale={.95} action="run" accent={C.orange} color={C.orange}/>
          <WoodCart x={350+local*2} y={1370} scale={.75} empty/>
          <Sign x={730} y={300} text="6 P.M." scale={.9}/>
        </>}
        {scene===6 && <>
          <SceneBg street/>
          <Tank x={100} y={650} scale={1.45} glow={1}/>
          <div style={{position:"absolute",left:350,top:1050,width:480,height:32,borderRadius:16,background:C.cyan,border:`8px solid ${C.ink}`,boxShadow:`0 0 40px ${C.cyan}`}}/>
          <div style={{position:"absolute",left:760,top:930,width:150,height:180,borderRadius:"30px",background:"#4D5D75",border:`9px solid ${C.ink}`}}/>
          {[0,1,2].map(i=><div key={i} style={{position:"absolute",left:770+i*44,top:760-i*35,width:78,height:170,borderRadius:"60% 40% 60% 40%",background:i===1?"#92E9FF":C.cyan,border:`7px solid ${C.ink}`,boxShadow:`0 0 34px ${C.cyan}`,transform:`rotate(${i*8-8}deg) scale(${1+Math.sin(local/8+i)*.1})`}}/>)}
          <Stickman x={440} y={1180} scale={.9} action="pump" color={C.green} accent={C.green}/>
          <Sign x={710} y={240} text="METHANE"/>
        </>}
        {scene===7 && <>
          <SceneBg street/>
          {[0,1,2,3,4].map(i=><div key={i} style={{position:"absolute",left:70+i*200,bottom:430,width:155,height:145,borderRadius:"22px",background:"#283950",border:`9px solid ${C.ink}`,boxShadow:"12px 15px 0 "+C.ink+"55"}}>
            <div style={{position:"absolute",left:43,top:-120,width:70,height:130,borderRadius:"60% 40% 60% 40%",background:C.cyan,border:`7px solid ${C.ink}`,boxShadow:`0 0 ${28+Math.sin(local/6+i)*8}px ${C.cyan}`,transform:`scale(${1+Math.sin(local/10+i)*.08})`}}/>
          </div>)}
          <Stickman x={480} y={1180} scale={.95} color={C.green} accent={C.green}/>
          <Stickman x={820} y={1180} scale={.85} accent={C.orange} color={C.orange}/>
          <WoodCart x={770} y={1430} scale={.62} empty/>
          <Crowd count={4} start={40} y={1460} scale={0.56}/>
          <Sign x={110} y={200} text="40 FLAMES" scale={.95}/>
        </>}
      </div>

      <div style={{position:"absolute",left:0,right:0,bottom:0,height:24,background:"#FFFFFF22"}}>
        <div style={{width:`${progress*100}%`,height:"100%",background:`linear-gradient(90deg,${C.cyan},${C.blue})`,boxShadow:`0 0 20px ${C.blue}`}}/>
      </div>
      <Audio src={staticFile("narration.wav")} />
    </AbsoluteFill>
  );
};
