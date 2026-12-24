import React,{useEffect,useMemo,useState} from 'react';
import {useDebounce} from '../hooks';
export default function Curriculum(){const[data,setData]=useState([]),[sec,setSec]=useState('genai'),[q,setQ]=useState(''),dq=useDebounce(q,250).toLowerCase(),[open,setOpen]=useState({});
  useEffect(()=>{const ac=new AbortController();fetch('/api/curriculum',{signal:ac.signal}).then(r=>r.json()).then(setData).catch(()=>{});return()=>ac.abort()},[]);
  const total=data.reduce((a,s)=>a+s.items.length,0);
  const list=useMemo(()=>dq?data.flatMap(s=>s.items.filter(i=>(i.t+i.d).toLowerCase().includes(dq)).map(i=>({...i,sec:s.title}))):(data.find(s=>s.id===sec)?.items||[]).map(i=>({...i})),[data,sec,dq]);
  return<div><div className="cbar"><input value={q} onChange={e=>setQ(e.target.value)} placeholder={`Search ${total} topics...`}/></div>
    {!dq&&<div className="tabs">{data.map(s=><button key={s.id} className={s.id===sec?'on':''} onClick={()=>setSec(s.id)}>{s.title} <small>{s.items.length}</small></button>)}</div>}
    <div className="cl">{list.map((i,n)=><div key={i.t+n} className="ci"><h4 onClick={()=>setOpen(o=>({...o,[i.t]:!o[i.t]}))}>{i.t}{i.sec&&<small> · {i.sec}</small>}</h4><p>{i.d}</p>{i.code&&<pre>{i.code}</pre>}</div>)}{!list.length&&<p>No topics found.</p>}</div></div>}
