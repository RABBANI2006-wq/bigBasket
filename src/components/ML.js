import React,{useEffect,useState} from 'react';
const D={age:30,cart_items:8,hour:19,discount:15,is_member:1,past_orders:12};
export default function ML(){const[info,setInfo]=useState(null),[x,setX]=useState(D),[p,setP]=useState(null);
  useEffect(()=>{fetch('/api/ml/info').then(r=>r.json()).then(setInfo)},[]);
  const go=async()=>setP(await(await fetch('/api/ml/predict',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(x)})).json());
  if(!info)return<p className="pad">Loading model…</p>;const m=info.metrics,max=Math.max(...info.weights.map(w=>Math.abs(w.weight)));
  return<div className="learn"><h2>📊 ML: Purchase prediction</h2><p>{info.algo} · dataset <code>server/ml/dataset.csv</code> ({m.rows} rows, {m.train} train / {m.test} test)</p>
    <div className="lgrid"><div className="lc"><h4>Metrics</h4><p>Accuracy <b>{m.accuracy}</b> · Precision <b>{m.precision}</b> · Recall <b>{m.recall}</b></p>
      <small>Confusion: TP {m.confusion.tp} · FP {m.confusion.fp} · FN {m.confusion.fn} · TN {m.confusion.tn}</small>
      <h4>Feature weights</h4>{info.weights.map(w=><div key={w.feature} className="bar"><span>{w.feature}</span><i style={{width:Math.abs(w.weight)/max*100+'%',background:w.weight<0?'#e53935':'#43a047'}}/><b>{w.weight}</b></div>)}</div>
    <div className="lc"><h4>Try a customer</h4>{Object.keys(D).map(k=><label key={k} className="fld">{k}<input type="number" value={x[k]} onChange={e=>setX({...x,[k]:e.target.value})}/></label>)}
      <button className="add" onClick={go}>Predict</button>{p&&<h3>{p.label} · {(p.probability*100).toFixed(1)}%</h3>}</div></div>
    <div className="lc" style={{overflowX:'auto'}}><h4>Dataset preview</h4><table><thead><tr>{info.cols.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{info.sample.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div></div>}
