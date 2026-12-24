import React,{useEffect,useState,lazy,Suspense} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import './App.css';
import {add,remove,sale} from './store/cartSlice';
import {useUI} from './context/UIContext';
import {useDebounce} from './hooks';
import Hero3D from './components/Hero3D';import Chatbot from './components/Chatbot';import Live from './components/Live';
const Checkout=lazy(()=>import('./components/Checkout')),Learn=lazy(()=>import('./components/Learn')),GenAI=lazy(()=>import('./components/GenAI')),ML=lazy(()=>import('./components/ML')); // code splitting + lazy loading
const cats=['All','Fruits & Vegetables','Staples','Dairy & Bread','Snacks','Beverages'],icons=['🛒','🥬','🍚','🥛','🍜','🧃'];
const brands=['Fresho','bb Royal','Organic','Milky Mist','Maggi'],prices=[[0,'Any price'],[50,'Up to Rs 50'],[100,'Up to Rs 100'],[300,'Up to Rs 300']];
function Card({p}){const d=useDispatch(),[qty,setQty]=useState(1);
  return<div className="card"><div className="off">Get {p.discount}% off</div><div className="em">{p.emoji}</div><small>{p.brand}</small><b>{p.name}</b>
    <div className="mrp">MRP: <s>Rs {p.price}</s> <strong>Rs {sale(p)}</strong></div>
    <div className="row"><input type="number" min="1" value={qty} onChange={e=>setQty(Math.max(1,+e.target.value||1))}/><button className="add" onClick={()=>d(add({p,qty}))}>ADD</button></div></div>}
export default function App(){const[ui,dis]=useUI(),d=useDispatch(),items=Object.values(useSelector(s=>s.cart.items));
  const[products,setP]=useState([]),[q,setQ]=useState(''),dq=useDebounce(q),[cat,setCat]=useState('All'),[bs,setBs]=useState([]),[mp,setMp]=useState(0),[show,setShow]=useState(false),[pay,setPay]=useState(false),[load,setLoad]=useState(true);
  useEffect(()=>{const ac=new AbortController(),s=new URLSearchParams({q:dq,category:cat,brand:bs.join(','),maxPrice:mp});setLoad(true);
    fetch('/api/products?'+s,{signal:ac.signal}).then(r=>r.json()).then(x=>{setP(x);setLoad(false)}).catch(e=>e.name!=='AbortError'&&setLoad(false));return()=>ac.abort()},[dq,cat,bs,mp]);
  useEffect(()=>{document.body.className=ui.dark?'dark':''},[ui.dark]);
  const count=items.reduce((a,i)=>a+i.qty,0),total=items.reduce((a,i)=>a+i.qty*sale(i.p),0),tb=b=>setBs(x=>x.includes(b)?x.filter(y=>y!==b):[...x,b]);
  return<div><header><div className="logo" onClick={()=>dis({type:'view',view:'shop'})}>bb <span>basket</span></div>
    <div className="search"><input placeholder="Search for products.." value={q} onChange={e=>setQ(e.target.value)}/><button>🔍</button></div>
    {[['shop','🛍 Shop'],['genai','🤖 GenAI'],['ml','📊 ML'],['learn','🎓 Hooks']].map(([v,l])=><button key={v} className={ui.view===v?'tab on':'tab'} onClick={()=>dis({type:'view',view:v})}>{l}</button>)}
    <button onClick={()=>dis({type:'theme'})} aria-label="theme">{ui.dark?'☀️':'🌙'}</button>
    <button className="basket" onClick={()=>setShow(!show)}>🧺 Basket ({count})</button></header><Live/>
    {show&&<div className="drawer"><h3>Your Basket</h3>{items.length?items.map(i=><div key={i.p.id} className="line">{i.p.emoji} {i.p.name} x{i.qty}<b>Rs {i.qty*sale(i.p)} <u onClick={()=>d(remove(i.p.id))}>✕</u></b></div>):<p>Empty</p>}<hr/><b>Total: Rs {total}</b>
      <button className="add" disabled={!items.length} onClick={()=>{setPay(true);setShow(false)}}>Checkout</button></div>}
    <Suspense fallback={<p className="pad">Loading…</p>}>{pay&&<Checkout onClose={()=>setPay(false)}/>}
    {ui.view==='learn'?<Learn/>:ui.view==='genai'?<GenAI/>:ui.view==='ml'?<ML/>:<><Hero3D/><nav className="hub">{cats.map((c,i)=><button key={c} className={c===cat?'on':''} onClick={()=>setCat(c)}>{icons[i]} {c}</button>)}</nav>
    <main><aside><h4>Brand</h4>{brands.map(b=><label key={b}><input type="checkbox" checked={bs.includes(b)} onChange={()=>tb(b)}/> {b}</label>)}<h4>Price</h4>{prices.map(([v,l])=><label key={v}><input type="radio" name="pr" checked={mp===v} onChange={()=>setMp(v)}/> {l}</label>)}</aside>
    <section><h3>{cat==='All'?'All Products':cat} ({products.length})</h3><div className="grid">{load?Array.from({length:8},(_,i)=><div key={i} className="card sk"/>):products.map(p=><Card key={p.id} p={p}/>)}</div></section></main></>}</Suspense><Chatbot/></div>}
