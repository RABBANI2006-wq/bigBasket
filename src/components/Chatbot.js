import React,{useEffect,useRef,useState} from 'react';
import {useChat} from '../store/chatStore';
export default function Chatbot(){const{open,msgs,toggle,push}=useChat();const[t,setT]=useState('');const[busy,setBusy]=useState(false);const end=useRef();
  useEffect(()=>{end.current?.scrollIntoView({behavior:'smooth'})},[msgs,open,busy]);
  const send=async e=>{e.preventDefault();const m=t.trim();if(!m||busy)return;setT('');push({text:m});setBusy(true);
    try{const d=await(await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:m})})).json();push({bot:true,text:d.reply,rag:d.rag})}
    catch{push({bot:true,text:'Server not reachable.'})}setBusy(false)};
  return<>{open&&<div className="chat"><div className="chead">🤖 BB Assistant · RAG<span onClick={toggle}>✕</span></div>
    <div className="msgs">{msgs.map((m,i)=><div key={i} className={'m '+(m.bot?'bot':'me')}>{m.text}
      {m.rag&&<details><summary>RAG pipeline · {m.rag.sources.length} sources</summary><ol>{m.rag.pipeline.map(p=><li key={p}>{p}</li>)}</ol>
        {m.rag.sources.map(s=><small key={s.title}>📄 {s.title} ({s.score})<br/></small>)}</details>}</div>)}
      {busy&&<div className="m bot typing"><i/><i/><i/></div>}<div ref={end}/></div>
    <form onSubmit={send}><input value={t} onChange={e=>setT(e.target.value)} placeholder="Ask: what is RAG?"/><button disabled={busy}>Send</button></form></div>}
    <button className="chatbtn" onClick={toggle} aria-label="chat">💬</button></>}
