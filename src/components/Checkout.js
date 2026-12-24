import React,{useState,useId} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {clear,sale} from '../store/cartSlice';
import {validate,RULES} from '../utils/validators';
export default function Checkout({onClose}){const d=useDispatch(),items=Object.values(useSelector(s=>s.cart.items)),id=useId();
  const total=items.reduce((a,i)=>a+i.qty*sale(i.p),0);const[f,setF]=useState({name:'',email:'',phone:'',pincode:''});const[err,setErr]=useState({});const[done,setDone]=useState('');
  const ch=k=>e=>{const v=e.target.value;setF(x=>({...x,[k]:v}));setErr(x=>({...x,[k]:validate(k,v)}))};
  const submit=async e=>{e.preventDefault();const E={};Object.keys(RULES).forEach(k=>{const m=validate(k,f[k]);if(m)E[k]=m});setErr(E);
    if(Object.keys(E).length||!items.length)return;const r=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(f)});const j=await r.json();if(j.ok){setDone(j.orderId);d(clear())}};
  if(done)return<div className="modal"><div className="box"><h2>✅ Order placed!</h2><p>Order ID <b>{done}</b></p><button className="add" onClick={onClose}>Close</button></div></div>;
  return<div className="modal"><form className="box" onSubmit={submit} noValidate><h2>Checkout · Rs {total}</h2>
    {Object.keys(RULES).map(k=><div key={k} className="fld"><label htmlFor={id+k}>{k}</label><input id={id+k} value={f[k]} onChange={ch(k)} className={err[k]?'bad':f[k]?'good':''}/><small>{err[k]}</small></div>)}
    <div className="row"><button type="button" onClick={onClose}>Cancel</button><button className="add" disabled={!items.length}>Place order</button></div></form></div>}
