import React,{useState,useMemo} from 'react';
import topics from '../data/genai';
const tokenize=s=>s.match(/[A-Za-z]+|\d+|[^\sA-Za-z\d]/g)||[];
const hash=w=>[...w].reduce((a,c)=>(a*31+c.charCodeAt(0))%50000,7);
export default function GenAI(){const[f,setF]=useState(''),[open,setOpen]=useState(0),[txt,setTxt]=useState('Fresh tomatoes are 15% off today!'),[q,setQ]=useState('How does RAG reduce hallucination?'),[r,setR]=useState(null),[shots,setShots]=useState(2);
  const list=useMemo(()=>topics.map((t,i)=>({...t,i})).filter(t=>t.title.toLowerCase().includes(f.toLowerCase())),[f]),tk=tokenize(txt);
  const ask=async()=>setR(await(await fetch('/api/rag/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q})})).json());
  const ex=[['Great rice','positive'],['Stale bread','negative'],['Fast delivery','positive']].slice(0,shots);
  return<div className="learn"><h2>🤖 Generative AI · 20 core concepts</h2>
    <input className="gsearch" placeholder="Filter concepts…" value={f} onChange={e=>setF(e.target.value)}/>
    <div className="lgrid">{list.map(t=><div key={t.i} className="lc" onClick={()=>setOpen(open===t.i?-1:t.i)}><h4>{t.i+1}. {t.title}</h4><p>{t.what}</p>
      {open===t.i&&<><p><b>How:</b> {t.how}</p><p><b>Example:</b> {t.ex}</p></>}</div>)}</div>
    <h2>🧪 Live demos</h2><div className="lgrid">
    <div className="lc"><h4>Tokenization</h4><input value={txt} onChange={e=>setTxt(e.target.value)}/><div className="toks">{tk.map((t,i)=><span key={i} title={'id '+hash(t)}>{t}<sub>{hash(t)}</sub></span>)}</div><small>{tk.length} tokens</small></div>
    <div className="lc"><h4>RAG playground</h4><input value={q} onChange={e=>setQ(e.target.value)}/><button className="add" onClick={ask}>Retrieve + Generate</button>
      {r&&<><p><b>{r.grounded?'Grounded answer':'No match'}:</b> {r.answer}</p><ol>{r.pipeline.map(p=><li key={p}>{p}</li>)}</ol>{r.sources.map(s=><small key={s.title}>📄 {s.title} · cosine {s.score}<br/></small>)}</>}</div>
    <div className="lc"><h4>Zero-shot vs Few-shot prompt</h4><label>Examples: {shots}<input type="range" min="0" max="3" value={shots} onChange={e=>setShots(+e.target.value)}/></label>
      <pre>{`Classify the review.\n${ex.map(([a,b])=>`Review: ${a}\nLabel: ${b}`).join('\n')}${ex.length?'\n':''}Review: Very fresh vegetables\nLabel:`}</pre><small>{shots===0?'Zero-shot':'Few-shot ('+shots+')'}</small></div>
    <div className="lc"><h4>Hallucination guard</h4><p>This project's bot answers <b>only</b> from retrieved chunks and says "I could not find that" when similarity is below 0.12, instead of guessing.</p></div></div></div>}
