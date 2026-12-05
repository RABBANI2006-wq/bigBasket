import React,{useEffect,useState,useRef} from 'react';
import './App.css';
const cats=['All','Fruits & Vegetables','Staples','Dairy & Bread','Snacks','Beverages'];
const icons=['🛒','🥬','🍚','🥛','🍜','🧃'];
const brands=['Fresho','bb Royal','Organic','Milky Mist','Maggi'];
const prices=[[0,'Any price'],[50,'Up to Rs 50'],[100,'Up to Rs 100'],[300,'Up to Rs 300']];
const sale=p=>Math.round(p.price*(1-p.discount/100));

function Card({p,onAdd}){
  const[qty,setQty]=useState(1);
  return(<div className="card"><div className="off">Get {p.discount}% off</div><div className="em">{p.emoji}</div>
    <small>{p.brand}</small><b>{p.name}</b>
    <div className="mrp">MRP: <s>Rs {p.price}</s> <strong>Rs {sale(p)}</strong></div>
    <div className="row"><input type="number" min="1" value={qty} onChange={e=>setQty(Math.max(1,+e.target.value||1))}/>
    <button className="add" onClick={()=>onAdd(p,qty)}>ADD</button></div></div>);
}

function Chatbot(){
  const[open,setOpen]=useState(false);const[t,setT]=useState('');
  const[msgs,setMsgs]=useState([{bot:true,text:'Hi! Ask me about offers, delivery or any product.'}]);
  const end=useRef();useEffect(()=>{if(end.current)end.current.scrollIntoView()},[msgs,open]);
  const send=async e=>{e.preventDefault();if(!t.trim())return;const m=t;setT('');setMsgs(x=>[...x,{text:m}]);
    try{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:m})});const d=await r.json();setMsgs(x=>[...x,{bot:true,text:d.reply}]);}
    catch{setMsgs(x=>[...x,{bot:true,text:'Server not reachable.'}]);}};
  return(<>{open&&<div className="chat"><div className="chead">🤖 BB Assistant <span onClick={()=>setOpen(false)}>✕</span></div>
    <div className="msgs">{msgs.map((m,i)=><div key={i} className={'m '+(m.bot?'bot':'me')}>{m.text}</div>)}<div ref={end}/></div>
    <form onSubmit={send}><input value={t} onChange={e=>setT(e.target.value)} placeholder="Type a message..."/><button>Send</button></form></div>}
    <button className="chatbtn" onClick={()=>setOpen(!open)}>💬</button></>);
}

export default function App(){
  const[products,setP]=useState([]);const[q,setQ]=useState('');const[cat,setCat]=useState('All');
  const[bs,setBs]=useState([]);const[mp,setMp]=useState(0);const[cart,setCart]=useState({});const[show,setShow]=useState(false);
  useEffect(()=>{const s=new URLSearchParams({q,category:cat,brand:bs.join(','),maxPrice:mp});
    fetch('/api/products?'+s).then(r=>r.json()).then(setP).catch(()=>setP([]));},[q,cat,bs,mp]);
  const add=(p,n)=>setCart(c=>({...c,[p.id]:{p,qty:(c[p.id]?c[p.id].qty:0)+n}}));
  const items=Object.values(cart),count=items.reduce((a,i)=>a+i.qty,0),total=items.reduce((a,i)=>a+i.qty*sale(i.p),0);
  const tb=b=>setBs(x=>x.includes(b)?x.filter(y=>y!==b):[...x,b]);
  return(<div>
    <header><div className="logo">bb <span>basket</span></div>
      <div className="search"><input placeholder="Search for products.." value={q} onChange={e=>setQ(e.target.value)}/><button>🔍</button></div>
      <span>📍 Bengaluru</span><button className="basket" onClick={()=>setShow(!show)}>🧺 My Basket ({count})</button></header>
    {show&&<div className="drawer"><h3>Your Basket</h3>{items.length?items.map(i=><div key={i.p.id} className="line">{i.p.emoji} {i.p.name} x{i.qty}<b>Rs {i.qty*sale(i.p)}</b></div>):<p>Empty</p>}<hr/><b>Total: Rs {total}</b></div>}
    <section className="hero"><div><h1>Fresh groceries, up to 20% off</h1><p>Delivery today 9:00 AM - 11:00 AM</p></div>
      <div className="scene"><div>🥦</div><div>🍞</div><div>🍚</div><div>🥛</div></div></section>
    <nav className="hub">{cats.map((c,i)=><button key={c} className={c===cat?'on':''} onClick={()=>setCat(c)}>{icons[i]} {c}</button>)}</nav>
    <main><aside><h4>Brand</h4>{brands.map(b=><label key={b}><input type="checkbox" checked={bs.includes(b)} onChange={()=>tb(b)}/> {b}</label>)}
      <h4>Price</h4>{prices.map(([v,l])=><label key={v}><input type="radio" name="pr" checked={mp===v} onChange={()=>setMp(v)}/> {l}</label>)}</aside>
      <section><h3>{cat==='All'?'All Products':cat} ({products.length})</h3><div className="grid">{products.map(p=><Card key={p.id} p={p} onAdd={add}/>)}</div></section></main>
    <Chatbot/></div>);
}
