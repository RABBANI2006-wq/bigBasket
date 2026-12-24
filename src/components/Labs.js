import React,{useRef,useState,useEffect} from 'react';
class ApiError extends Error{constructor(m,status){super(m);this.name='ApiError';this.status=status}}
class Animal{#id=1;constructor(n){this.n=n}get id(){return this.#id}speak(){return `${this.n} makes a sound`}}
class Dog extends Animal{speak(){return super.speak()+': woof'}}
export default function Labs(){const ul=useRef(),[items,setItems]=useState(['Milk','Bread']),[st,setSt]=useState(''),[js,setJs]=useState('{"a":1,"b":[2,3]}'),[jo,setJo]=useState(''),[er,setEr]=useState(''),[hit,setHit]=useState(''),[,setT]=useState(0);
  useEffect(()=>{const el=ul.current,h=e=>{const li=e.target.closest('li');if(li)setHit(`Delegated click: ${li.dataset.n} (parent: ${li.parentElement.tagName})`)};el.addEventListener('click',h);return()=>el.removeEventListener('click',h)},[]);
  const dyn=()=>{const li=document.createElement('li');li.textContent='Dynamic '+(ul.current.children.length+1);li.dataset.n=li.textContent;ul.current.append(li)};
  const store=()=>{localStorage.setItem('lab','persists');sessionStorage.setItem('lab','tab only');setSt(`local=${localStorage.getItem('lab')} | session=${sessionStorage.getItem('lab')}`)};
  const parse=()=>{try{setJo(JSON.stringify(JSON.parse(js),null,2))}catch(e){setJo('Invalid JSON: '+e.message)}};
  const boom=async()=>{try{const r=await fetch('/api/nope');if(!r.ok)throw new ApiError('Not found',r.status)}catch(e){setEr(e instanceof ApiError?`${e.name} ${e.status}: ${e.message}`:e.message)}finally{setT(x=>x+1)}};
  const d=new Dog('Rex');
  return<div className="lgrid"><div className="lc"><h4>DOM: creation + event delegation</h4><button onClick={dyn}>Create element</button><ul ref={ul} className="dl">{items.map(i=><li key={i} data-n={i}>{i}</li>)}</ul><p>{hit}</p>
      <h4>OOP</h4><p>{d.speak()} · private id via getter = {d.id}</p></div>
    <div className="lc"><h4>Browser storage</h4><button onClick={store}>Save local + session</button><p>{st}</p>
      <h4>JSON.parse / stringify</h4><textarea value={js} onChange={e=>setJs(e.target.value)} rows={3}/><button onClick={parse}>Parse + pretty</button><pre>{jo}</pre>
      <h4>Custom error + async try/catch/finally</h4><button onClick={boom}>Call missing API</button><p>{er}</p></div></div>}
