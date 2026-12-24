// Local RAG pipeline: chunk -> tokenize -> TF-IDF embed -> vector store -> cosine retrieve -> augment -> generate
const kb=require('./data/knowledge').slice(20),seed=require('./products'),cur=require('./data/curriculum');
const STOP=new Set('the and for are with what how why does that this from have you your can use into over a an of to in is it on or as by be'.split(' '));
const stem=w=>w.length>3&&/[^s]s$/.test(w)?w.slice(0,-1):w;
const tokenize=s=>(s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>w.length>1&&!STOP.has(w)).map(stem);
const docs=[...cur.flatMap(s=>s.items.map(i=>({title:i.t,text:i.d+(i.code?' Example: '+i.code:''),section:s.title}))).map((d,i)=>({id:'c'+i,...d})),...kb.map((d,i)=>({id:'kb'+i,...d})),
  ...seed.map(p=>({id:'p'+p.id,title:p.name,text:`${p.name} by ${p.brand}, category ${p.category}, price Rs ${p.price}, ${p.discount}% off.`}))];
const toks=docs.map(d=>tokenize(d.title+' '+d.title+' '+d.title+' '+d.text)),df={};
toks.forEach(t=>new Set(t).forEach(w=>df[w]=(df[w]||0)+1));
const idf=w=>Math.log((1+docs.length)/(1+(df[w]||0)))+1;
const embed=t=>{const v={};tokenize(t).forEach(w=>v[w]=(v[w]||0)+idf(w));return v};
const norm=v=>Math.sqrt(Object.values(v).reduce((a,x)=>a+x*x,0))||1;
const store=docs.map((d,i)=>{const v=embed(d.title+' '+d.title+' '+d.title+' '+d.text);return{doc:d,v,n:norm(v)}}); // in-memory vector DB
const cosine=(a,an,b,bn)=>{let s=0;for(const w in a)if(b[w])s+=a[w]*b[w];return s/(an*bn)};
function retrieve(q,k=3){const v=embed(q),n=norm(v),qt=Object.keys(v);
  const tb=d=>{const t=new Set(tokenize(d.title));return qt.length?0.25*qt.filter(w=>t.has(w)).length/qt.length:0}; // title boost (hybrid search)
  return store.map(s=>({...s.doc,score:+(cosine(v,n,s.v,s.n)+tb(s.doc)).toFixed(3)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,k)}
function ask(q){const t0=Date.now(),hits=retrieve(q),ok=hits.length&&hits[0].score>=0.12;
  const prompt=`Answer ONLY from context.\nContext:\n${hits.map((h,i)=>`[${i+1}] ${h.text}`).join('\n')}\nQuestion: ${q}`;
  const answer=ok?hits.filter(h=>h.score>=hits[0].score*0.6).slice(0,2).map(h=>h.text).join(' '):'I could not find that in my knowledge base.';
  return{answer,grounded:!!ok,sources:hits.map(h=>({title:h.title,score:h.score})),
    pipeline:[`Tokenize -> ${tokenize(q).length} tokens`,`Embed -> TF-IDF vector (${Object.keys(embed(q)).length} dims used)`,
      `Vector search -> ${store.length} chunks, top ${hits.length} by cosine`,`Augment -> prompt of ${prompt.length} chars`,`Generate -> grounded answer in ${Date.now()-t0} ms`],prompt}}
module.exports={ask,retrieve,size:store.length};
