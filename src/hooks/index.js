import {useState,useEffect,useRef,useDebugValue} from 'react';
export function useDebounce(v,ms=300){const[d,setD]=useState(v);useEffect(()=>{const t=setTimeout(()=>setD(v),ms);return()=>clearTimeout(t)},[v,ms]);useDebugValue(d);return d}
export function useThrottle(fn,ms=500){const last=useRef(0);return(...a)=>{const n=Date.now();if(n-last.current>=ms){last.current=n;fn(...a)}}}
export function useLocalStorage(k,init){const[v,setV]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))??init}catch{return init}});
  useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},[k,v]);return[v,setV]}
export function useEventSource(url,max=5){const[ev,setEv]=useState([]);
  useEffect(()=>{const es=new EventSource(url);es.onmessage=e=>setEv(x=>[JSON.parse(e.data),...x].slice(0,max));return()=>es.close()},[url,max]);return ev} // cleanup prevents memory leak
