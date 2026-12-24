import React,{useState,useMemo,useCallback,useReducer,useRef,useLayoutEffect,useTransition,useDeferredValue,useImperativeHandle,forwardRef,useContext,useId,useSyncExternalStore,useEffect} from 'react';
import {useDebounce,useThrottle} from '../hooks';
import Curriculum from './Curriculum';import Labs from './Labs';
import {useUI} from '../context/UIContext';
const Fancy=forwardRef((p,ref)=>{const i=useRef();useImperativeHandle(ref,()=>({focus:()=>i.current.focus()}));return<input ref={i} placeholder="child input"/>});
const online=()=>useSyncExternalStore(cb=>{window.addEventListener('online',cb);window.addEventListener('offline',cb);return()=>{window.removeEventListener('online',cb);window.removeEventListener('offline',cb)}},()=>navigator.onLine);
const sleep=(ms,v,fail)=>new Promise((res,rej)=>setTimeout(()=>fail?rej(new Error(v)):res(v),ms));
function HooksLab(){
  const[n,setN]=useState(0),[c,dc]=useReducer((s,a)=>s+a,0),[q,setQ]=useState(''),dq=useDebounce(q,400),ds=useDeferredValue(q),[pend,start]=useTransition(),[ui]=useUI(),on=online();
  const sq=useMemo(()=>n*n,[n]),inc=useCallback(()=>setN(x=>x+1),[]),ref=useRef(),box=useRef(),[w,setW]=useState(0),id=useId(),[out,setOut]=useState([]),[thr,setThr]=useState(0);
  useLayoutEffect(()=>{setW(box.current.offsetWidth)},[]);const th=useThrottle(()=>setThr(x=>x+1),1000);
  const log=m=>setOut(o=>[m,...o].slice(0,6));
  const run=async()=>{log('all: '+(await Promise.all([sleep(200,'A'),sleep(100,'B')])).join(','));log('race: '+await Promise.race([sleep(300,'slow'),sleep(50,'fast')]));
    log('allSettled: '+(await Promise.allSettled([sleep(50,'ok'),sleep(50,'boom',true)])).map(r=>r.status).join(','))};
  const hooks=[['useState',`count ${n}`,<button onClick={inc}>+1</button>],['useReducer',`reducer ${c}`,<button onClick={()=>dc(1)}>dispatch</button>],['useMemo / useCallback',`square ${sq}`,null],
    ['useRef / useImperativeHandle','',<><Fancy ref={ref}/><button onClick={()=>ref.current.focus()}>focus</button></>],['useLayoutEffect',`width ${w}px`,null],['useContext',ui.dark?'dark':'light',null],
    ['useDeferredValue / useTransition',`deferred "${ds}" ${pend?'…':''}`,<button onClick={()=>start(()=>setQ(q+'!'))}>transition</button>],['useId',id,null],['useSyncExternalStore',on?'online':'offline',null],['useEffect','see Live feed cleanup',null]];
  return<div ref={box}>
    <div className="lgrid"><div className="lc"><h4>React Hooks</h4>{hooks.map(([a,b,x])=><div key={a} className="hk"><b>{a}</b><span>{b}</span>{x}</div>)}</div>
    <div className="lc"><h4>Async: Promise.all / race / allSettled</h4><button onClick={run}>Run</button><ul>{out.map((o,i)=><li key={i}>{o}</li>)}</ul>
      <h4>Debounce</h4><input value={q} onChange={e=>setQ(e.target.value)} placeholder="type fast"/><p>debounced: {dq}</p>
      <h4>Throttle</h4><button onClick={th}>spam click</button> fired {thr}×</div></div>
    <div className="lc"><h4>Where each topic lives in this repo</h4><ul className="map">
      <li><b>RAG / Embeddings / Vector DB / Context / Hallucination</b> → server/rag.js, data/knowledge.js, chatbot</li>
      <li><b>Redux Toolkit</b> → store/cartSlice.js · <b>Zustand</b> → store/chatStore.js · <b>Context+useReducer</b> → context/UIContext.js</li>
      <li><b>Regex validation</b> → utils/validators.js + server /api/checkout · <b>Real-time</b> → SSE /api/live</li>
      <li><b>TypeScript, ES6+, closures, OOP, DOM, JSON</b> → /typescript-concepts and /js-concepts</li></ul></div></div>}

export default function Learn(){const[tab,setTab]=useState('cur');
  return<div className="learn"><h2>🎓 Learn · Gen AI, React, TypeScript, JavaScript</h2>
    <div className="tabs">{[['cur','📚 Curriculum'],['hooks','🪝 Hooks & Async Lab'],['dom','🧪 DOM · Storage · JSON Lab']].map(([k,l])=><button key={k} className={k===tab?'on':''} onClick={()=>setTab(k)}>{l}</button>)}</div>
    {tab==='cur'&&<Curriculum/>}{tab==='hooks'&&<HooksLab/>}{tab==='dom'&&<Labs/>}</div>}
