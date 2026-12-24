import {configureStore,createSlice} from '@reduxjs/toolkit';
// Redux Toolkit: global cart state (persisted via localStorage)
const load=()=>{try{return JSON.parse(localStorage.getItem('bb-cart'))||{}}catch{return{}}};
const cart=createSlice({name:'cart',initialState:{items:load()},reducers:{
  add:(s,{payload:{p,qty}})=>{const i=s.items[p.id];s.items[p.id]={p,qty:(i?i.qty:0)+qty}},
  remove:(s,{payload})=>{delete s.items[payload]},clear:s=>{s.items={}}}});
export const {add,remove,clear}=cart.actions;
export const sale=p=>Math.round(p.price*(1-p.discount/100));
export const store=configureStore({reducer:{cart:cart.reducer}});
store.subscribe(()=>{try{localStorage.setItem('bb-cart',JSON.stringify(store.getState().cart.items))}catch{}});
