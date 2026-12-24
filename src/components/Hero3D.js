import React,{useEffect,useRef} from 'react';
// 3D grocery carousel: spins on its own, drag or swipe to turn it
const items=[['🍅','Tomato'],['🍌','Banana'],['🍞','Bread'],['🥛','Curd'],['🍚','Rice'],['🍎','Apple'],['🥔','Potato'],['🧃','Juice']];
const css=`
.ring-stage{height:260px;perspective:900px;display:grid;place-items:center;cursor:grab;touch-action:pan-y;user-select:none}
.ring-stage:active{cursor:grabbing}
.ring{position:relative;width:100px;height:130px;transform-style:preserve-3d}
.ring div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border-radius:16px;background:#fff;color:#0b3d2e;font-weight:700;font-size:14px;box-shadow:0 10px 24px rgba(0,0,0,.3)}
.ring span{font-size:52px}
@media(max-width:420px){.ring-stage{transform:scale(.75)}}`;
export default function Hero3D(){const ring=useRef(),angle=useRef(0),drag=useRef(null);
  useEffect(()=>{let id;const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick=()=>{if(!still&&drag.current===null)angle.current+=.3;
      if(ring.current)ring.current.style.transform=`translateZ(-170px) rotateX(-10deg) rotateY(${angle.current}deg)`;
      id=requestAnimationFrame(tick)};
    tick();return()=>cancelAnimationFrame(id)},[]);
  const down=e=>{drag.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)};
  const move=e=>{if(drag.current===null)return;angle.current+=(e.clientX-drag.current)*.5;drag.current=e.clientX};
  const up=()=>{drag.current=null};
  return<section className="hero"><style>{css}</style><div><h1>Fresh groceries, <em>up to 20% off</em></h1><p>Delivery today 9:00 AM - 11:00 AM · Ask our AI assistant anything</p></div>
    <div className="ring-stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <div className="ring" ref={ring}>{items.map(([e,n],i)=><div key={n} style={{transform:`rotateY(${i*45}deg) translateZ(170px)`}}><span>{e}</span>{n}</div>)}</div></div></section>}
