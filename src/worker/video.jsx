import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";

const C = {
  ink:"#151820", navy:"#17233B", blue:"#236B9D", cream:"#FFF4D6",
  gold:"#F5B942", green:"#55BFA3", red:"#D85C57", gray:"#D6DCE5"
};

const narration = [
  "Setiap pagi, Raka mengantar 12 pesanan sebelum matahari naik.",
  "Setiap pesanan menghasilkan keuntungan 20 ribu rupiah.",
  "Tetapi upah Raka hanya lima persen dari seluruh keuntungan.",
  "Bos tersenyum saat omzet toko melewati sepuluh juta rupiah.",
  "Raka berhenti tersenyum karena sepatu kerjanya sudah tipis.",
  "Ia melacak satu hari kerja hingga pukul delapan malam.",
  "Empat belas pesanan lahir dari sepuluh jam kerja keras.",
  "Satu pesanan membayar Raka seribu rupiah.",
  "Empat belas pesanan hanya menghasilkan empat belas ribu.",
  "Sisa keuntungan hampir dua ratus tujuh puluh ribu milik toko.",
  "Raka memberi tahu rekan kerja lewat meja yang sama.",
  "Seminggu kemudian, mereka menulis daftar waktu dan ongkos.",
  "Perhitungan mereka terbuka untuk semua karyawan.",
  "Pemilik akhirnya menambah upah menjadi lima ribu per pesanan.",
  "Gaji Raka naik, tetapi semua pekerja ikut diawasi dari daftar.",
  "Kini bos tetap kaya, tetapi karyawan tidak lagi bekerja dalam gelap."
];

const Stickman = ({x,y,scale=1,shirt=C.blue,pose="idle",flip=false,boss=false}) => (
  <div style={{position:"absolute",left:x,top:y,width:200,height:360,transform:`scale(${scale}) scaleX(${flip?-1:1})`,transformOrigin:"bottom center"}}>
    <div style={{position:"absolute",left:70,top:12,width:82,height:82,borderRadius:"50%",background:"#C58C64",border:`8px solid ${C.ink}`}}>
      {boss && <div style={{position:"absolute",left:-8,top:-18,width:98,height:30,borderRadius:"12px",background:"#9B6B43",border:`7px solid ${C.ink}`}} />}
      <div style={{position:"absolute",left:20,top:30,width:8,height:8,borderRadius:"50%",background:C.ink}}/>
      <div style={{position:"absolute",right:20,top:30,width:8,height:8,borderRadius:"50%",background:C.ink}}/>
    </div>
    <div style={{position:"absolute",left:48,top:88,width:112,height:150,borderRadius:"40px 40px 18px 18px",background:shirt,border:`8px solid ${C.ink}`}}/>
    <div style={{position:"absolute",left:58,top:228,width:36,height:120,borderRadius:12,background:"#5A4A42",border:`7px solid ${C.ink}`}}/>
    <div style={{position:"absolute",right:58,top:228,width:36,height:120,borderRadius:12,background:"#5A4A42",border:`7px solid ${C.ink}`}}/>
    <div style={{position:"absolute",left:-12,top:100,width:62,height:118,borderRadius:28,background:shirt,border:`8px solid ${C.ink}`,transform:`rotate(${pose==="wave"?-35:pose==="point"?-55:0}deg)`,transformOrigin:"top center"}}/>
    <div style={{position:"absolute",right:-12,top:100,width:62,height:118,borderRadius:28,background:shirt,border:`8px solid ${C.ink}`,transform:`rotate(${pose==="carry"?25:pose==="cheer"?-45:0}deg)`,transformOrigin:"top center"}}/>
  </div>
);

const Package = ({x,y,scale=1,label="12"}) => (
  <div style={{position:"absolute",left:x,top:y,width:180,height:150,transform:`scale(${scale})`}}>
    <div style={{position:"absolute",left:20,bottom:10,width:140,height:118,background:"#C98950",border:`8px solid ${C.ink}`,boxShadow:"12px 12px 0 #15182055"}}/>
    <div style={{position:"absolute",left:44,bottom:38,width:92,height:92,borderRadius:"10px",background:C.cream,border:`7px solid ${C.ink}`,fontSize:42,fontWeight:900,textAlign:"center",lineHeight:"92px",color:C.ink}}>{label}</div>
  </div>
);

const Card = ({title,body,accent=C.gold}) => (
  <div style={{position:"absolute",left:60,right:60,bottom:105,background:"#FFFDF8",border:`8px solid ${C.ink}`,borderRadius:24,padding:"34px 38px",boxShadow:"16px 18px 0 #15182055"}}>
    <div style={{height:14,borderRadius:8,background:accent,marginBottom:18}}/>
    <div style={{fontSize:28,fontWeight:900,letterSpacing:3,color:accent,textTransform:"uppercase",marginBottom:10}}>{title}</div>
    <div style={{fontSize:43,lineHeight:1.18,fontWeight:800,color:C.ink}}>{body}</div>
  </div>
);

const Shop = ({night=false}) => (
  <AbsoluteFill style={{background:`linear-gradient(180deg,${night?"#0F1A2E":"#92C9E8"} 0%,${night?"#17233B":"#BFE6F2"} 62%,#D7C08C 62%)`}}>
    <div style={{position:"absolute",left:80,top:520,width:920,height:470,background:"#EDE7D8",border:`10px solid ${C.ink}`,boxShadow:"18px 18px 0 #15182055"}}>
      <div style={{position:"absolute",left:-20,top:-150,width:960,height:170,background:C.red,clipPath:"polygon(0 45%,100% 45%,100% 100%,0 100%)",border:"10px solid "+C.ink}}/>
      {[120,390,660].map((x,i)=><div key={x} style={{position:"absolute",left:x,bottom:0,width:170,height:250,background:i===1?"#F8F2DE":"#D8CDAE",border:"8px solid "+C.ink}}><div style={{position:"absolute",left:42,bottom:0,width:86,height:120,borderRadius:"43px 43px 0 0",background:"#5A4A42",border:"7px solid "+C.ink}} /></div>)}
    </div>
  </AbsoluteFill>
);

export const calculateWorkerMetadata = () => ({durationInFrames:3600});

export const WorkerShort = () => {
  const frame = useCurrentFrame();
  const {durationInFrames}=useVideoConfig();
  const sceneLength=225;
  const scene=Math.min(narration.length-1,Math.floor(frame/sceneLength));
  const local=frame-scene*sceneLength;
  const enter=interpolate(local,[0,12],[70,0],{extrapolateRight:"clamp"});
  const exit=interpolate(local,[213,224],[0,-50],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const progress=frame/durationInFrames;

  const title=narration[scene].split(" ").slice(0,5).join(" ");
  return (
    <AbsoluteFill style={{fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden",color:C.ink}}>
      <div style={{position:"absolute",inset:0,transform:`translateY(${enter+exit}px)`}}>
        {scene===0 && <><Shop/><Stickman x={130+local*2} y={1110} scale={1.15} shirt={C.green} pose="carry"/>{[0,1,2].map(i=><Package key={i} x={820+i*100-local*1.5} y={1200+i*70} scale={.7} label={`${12-i}`}/>) }<Card title="Pagi hari" body={narration[scene]} accent={C.green}/></>}
        {scene===1 && <><Shop/><Package x={150} y={1180} scale={1.2} label="20"/><Stickman x={620} y={1120} scale={1.15} shirt={C.green}/><div style={{position:"absolute",left:390,top:360,fontSize:92,fontWeight:900,color:C.ink}}>Rp20.000</div><Card title="Keuntungan" body={narration[scene]} accent={C.gold}/></>}
        {scene===2 && <><Shop/><Stickman x={730} y={1120} scale={1.15} shirt={C.green}/><Stickman x={400} y={1120} scale={1.15} shirt={C.red} boss/><div style={{position:"absolute",left:520,top:420,width:360,height:160,background:C.cream,border:`8px solid ${C.ink}`,borderRadius:20,fontSize:62,fontWeight:900,textAlign:"center",lineHeight:"160px"}}>5%</div><Card title="Upah" body={narration[scene]} accent={C.red}/></>}
        {scene===3 && <><Shop night/><Stickman x={650} y={1120} scale={1.2} shirt={C.red} boss pose="cheer"/><Stickman x={150} y={1120} scale={.8} shirt={C.green}/><div style={{position:"absolute",left:250,top:350,width:580,height:170,borderRadius:24,background:C.cream,border:`8px solid ${C.ink}`,fontSize:58,fontWeight:900,textAlign:"center",lineHeight:"170px"}}>OMZET Rp10 JT</div><Card title="Omzet naik" body={narration[scene]} accent={C.gold}/></>}
        {scene===4 && <><Shop night/><Stickman x={440} y={1120} scale={1.25} shirt={C.green}/><div style={{position:"absolute",left:220,top:760,width:260,height:38,borderRadius:20,background:"#3D2C25",border:`8px solid ${C.ink}`,transform:"rotate(8deg)"}}/><div style={{position:"absolute",left:520,top:760,width:260,height:38,borderRadius:20,background:"#3D2C25",border:`8px solid ${C.ink}`,transform:"rotate(-8deg)"}}/><Card title="Kondisi nyata" body={narration[scene]} accent={C.red}/></>}
        {scene===5 && <><Shop night/><Stickman x={180} y={1120} scale={1.1} shirt={C.green}/><div style={{position:"absolute",left:520,top:380,width:430,height:280,background:C.cream,border:`8px solid ${C.ink}`,borderRadius:24,padding:35,fontSize:62,fontWeight:900}}>08.00<br/>—<br/>20.00</div><Card title="Satu hari" body={narration[scene]} accent={C.blue}/></>}
        {scene===6 && <><Shop/><Stickman x={150} y={1120} scale={.9} shirt={C.green}/>{[0,1,2,3,4].map(i=><Package key={i} x={420+i*100} y={1250+(i%2)*80} scale={.55} label={`${i+10}`}/>) }<div style={{position:"absolute",left:380,top:360,fontSize:86,fontWeight:900}}>14 pesanan</div><Card title="Sepuluh jam" body={narration[scene]} accent={C.green}/></>}
        {scene===7 && <><Shop/><Package x={430} y={1150} scale={1.35} label="1"/><Stickman x={150} y={1120} scale={.9} shirt={C.green}/><div style={{position:"absolute",left:480,top:350,width:420,height:150,background:C.cream,border:`8px solid ${C.ink}`,borderRadius:24,fontSize:56,fontWeight:900,textAlign:"center",lineHeight:"150px"}}>Rp1.000</div><Card title="Per pesanan" body={narration[scene]} accent={C.gold}/></>}
        {scene===8 && <><Shop/><div style={{position:"absolute",left:220,top:400,width:640,height:220,background:C.cream,border:`8px solid ${C.ink}`,borderRadius:24,fontSize:82,fontWeight:900,textAlign:"center",lineHeight:"220px"}}>14 × Rp1.000</div><Stickman x={760} y={1120} scale={1.15} shirt={C.green}/><Card title="Total upah" body={narration[scene]} accent={C.red}/></>}
        {scene===9 && <><Shop/><div style={{position:"absolute",left:130,top:300,width:820,height:260,background:C.cream,border:`8px solid ${C.ink}`,borderRadius:24,fontSize:70,fontWeight:900,textAlign:"center",lineHeight:"260px"}}>SISA<br/>Rp270.000</div><Stickman x={760} y={1120} scale={1.15} shirt={C.red} boss/><Card title="Keuntungan toko" body={narration[scene]} accent={C.gold}/></>}
        {scene===10 && <><Shop night/><Stickman x={130} y={1120} scale={1.05} shirt={C.green}/><Stickman x={430} y={1120} scale={1.05} shirt={C.blue}/><Stickman x={730} y={1120} scale={1.05} shirt={C.red}/><div style={{position:"absolute",left:250,top:380,width:580,height:120,background:C.cream,border:`8px solid ${C.ink}`,borderRadius:24,fontSize:44,fontWeight:900,textAlign:"center",lineHeight:"120px"}}>CERITAKAN ANGKANYA</div><Card title="Berbagi data" body={narration[scene]} accent={C.blue}/></>}
        {scene===11 && <><Shop/><div style={{position:"absolute",left:120,top:340,width:840,height:600,background:"#F8F1DF",border:`10px solid ${C.ink}`,boxShadow:"16px 18px 0 #15182055",padding:30,fontSize:38,fontWeight:900}}><div style={{borderBottom:"5px solid "+C.ink,paddingBottom:20}}>Minggu ini</div>{["Waktu 10 jam","Pesanan 14","Upah Rp14.000","Hasil Rp280.000"].map((r,i)=><div key={r} style={{borderBottom:"3px solid "+C.ink,padding:"28px 10px"}}>{r}</div>)}</div><Card title="Bukti bersama" body={narration[scene]} accent={C.green}/></>}
        {scene===12 && <><Shop/><Stickman x={120} y={1120} scale={.9} shirt={C.green}/><Stickman x={430} y={1120} scale={.9} shirt={C.blue}/><Stickman x={740} y={1120} scale={.9} shirt={C.red}/><div style={{position:"absolute",left:330,top:300,width:420,height:420,borderRadius:"50%",background:C.cream,border:`10px solid ${C.ink}`,fontSize:54,fontWeight:900,textAlign:"center",paddingTop:150}}>DAFTAR<br/>TERBUKA</div><Card title="Tanggung jawab" body={narration[scene]} accent={C.green}/></>}
        {scene===13 && <><Shop/><Stickman x={710} y={1120} scale={1.15} shirt={C.red} boss/><Stickman x={170} y={1120} scale={.95} shirt={C.green} pose="point"/><div style={{position:"absolute",left:160,top:350,width:760,height:180,background:C.cream,border:`8px solid ${C.ink}`,borderRadius:24,fontSize:64,fontWeight:900,textAlign:"center",lineHeight:"180px"}}>Rp5.000 / pesanan</div><Card title="Kesepakatan" body={narration[scene]} accent={C.gold}/></>}
        {scene===14 && <><Shop night/><Stickman x={140} y={1120} scale={.9} shirt={C.green}/><Stickman x={430} y={1120} scale={.9} shirt={C.blue}/><Stickman x={720} y={1120} scale={.9} shirt={C.red}/><div style={{position:"absolute",left:250,top:350,width:580,height:220,background:C.cream,border:`8px solid ${C.ink}`,borderRadius:24,fontSize:58,fontWeight:900,textAlign:"center",paddingTop:45}}>GAJI NAIK<br/>DIAWASI BERSAMA</div><Card title="Bukan rahasia" body={narration[scene]} accent={C.green}/></>}
        {scene===15 && <><Shop night/><Stickman x={180} y={1120} scale={1.1} shirt={C.green} pose="cheer"/><Stickman x={680} y={1120} scale={1.1} shirt={C.red} boss pose="wave"/><div style={{position:"absolute",left:310,top:380,width:460,height:180,background:C.cream,border:`8px solid ${C.ink}`,borderRadius:24,fontSize:54,fontWeight:900,textAlign:"center",lineHeight:"180px"}}>TERANGKAN SEMUA</div><Card title="Keseimbangan" body={narration[scene]} accent={C.gold}/></>}
      </div>
      <div style={{position:"absolute",left:0,right:0,bottom:0,height:18,background:C.cream}}>
        <div style={{width:`${progress*100}%`,height:"100%",background:C.gold}}/>
      </div>
    </AbsoluteFill>
  );
};
