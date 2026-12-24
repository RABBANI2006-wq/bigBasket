const express=require('express'),cors=require('cors');
const seed=require('./products');const rag=require('./rag');const ml=require('./ml/model');
const app=express();app.use(cors(),express.json());
let Product=null;
(async()=>{try{
  if(process.env.VERCEL&&!process.env.MONGO_URI)return;
  const m=require('mongoose');
  await m.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/bigbasket',{serverSelectionTimeoutMS:2000});
  Product=m.model('Product',new m.Schema({id:Number,name:String,brand:String,category:String,price:Number,discount:Number,emoji:String}));
  if(!(await Product.countDocuments()))await Product.insertMany(seed);
  console.log('MongoDB connected');
}catch(e){console.log('MongoDB not available - using built-in sample data');}})();
const all=async()=>Product?Product.find().lean():seed;

app.get('/api/products',async(req,res)=>{
  let l=await all();const{q,category,brand,maxPrice}=req.query;
  if(q)l=l.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()));
  if(category&&category!=='All')l=l.filter(p=>p.category===category);
  if(brand)l=l.filter(p=>brand.split(',').includes(p.brand));
  if(+maxPrice)l=l.filter(p=>p.price<=+maxPrice);
  res.json(l);
});

app.post('/api/chat',async(req,res)=>{
  const t=String(req.body.message||'').toLowerCase(),l=await all();let reply;
  if(/deliver|slot/.test(t))reply='Standard delivery: today 9:00 AM - 11:00 AM. Orders above Rs 500 ship free.';
  else if(/offer|discount|deal/.test(t)){const b=[...l].sort((a,b)=>b.discount-a.discount)[0];reply=`Best deal now: ${b.emoji} ${b.name} at ${b.discount}% off!`;}
  else if(/pay|cod|upi/.test(t))reply='We accept UPI, cards, net banking and cash on delivery.';
  else if(/\b(hi|hello|hey)\b/.test(t))reply='Hello! I can help with products, offers, delivery and payments.';
  else if(rag.ask(t).grounded&&!seed.some(p=>t.includes(p.name.split(' ')[0].toLowerCase()))){const r=rag.ask(t);reply=r.answer;return res.json({reply,rag:r})}
  else{const w=t.split(/\W+/).filter(x=>x.length>2);const f=l.filter(p=>w.some(x=>p.name.toLowerCase().includes(x)||p.category.toLowerCase().includes(x))).slice(0,3);
    reply=f.length?'I found: '+f.map(p=>`${p.emoji} ${p.name} (Rs ${p.price})`).join(', '):'Try asking about offers, delivery, payments or a product name.';}
  res.json({reply});
});
app.get('/api/curriculum',(req,res)=>res.json(require('./data/curriculum')));
app.post('/api/rag/ask',(req,res)=>res.json(rag.ask(String(req.body.question||''))));
app.get('/api/rag/stats',(req,res)=>res.json({chunks:rag.size,method:'TF-IDF + cosine (in-memory vector store)'}));
app.get('/api/recommend/:id',async(req,res)=>{const l=await all(),b=l.find(p=>p.id==req.params.id);if(!b)return res.json([]);
  const sc=p=>(p.category===b.category?2:0)+(p.brand===b.brand?1:0)-Math.abs(p.price-b.price)/300;
  res.json(l.filter(p=>p.id!==b.id).sort((x,y)=>sc(y)-sc(x)).slice(0,4))});
const V={name:/^[A-Za-z][A-Za-z .'-]{1,49}$/,email:/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/,phone:/^[6-9]\d{9}$/,pincode:/^[1-9]\d{5}$/};
app.post('/api/checkout',(req,res)=>{const e={};for(const k in V)if(!V[k].test(String(req.body[k]||'').trim()))e[k]='invalid';
  Object.keys(e).length?res.status(400).json({errors:e}):res.json({ok:true,orderId:'BB'+Date.now().toString().slice(-7)})});
app.get('/api/live',(req,res)=>{res.set({'Content-Type':'text/event-stream','Cache-Control':'no-cache',Connection:'keep-alive'});
  const cities=['Bengaluru','Mysuru','Hubballi'];const id=setInterval(async()=>{const l=await all(),p=l[Math.floor(Math.random()*l.length)];
    res.write(`data:${JSON.stringify({text:`${p.emoji} ${p.name} ordered in ${cities[Math.floor(Math.random()*3)]}`,t:Date.now()})}\n\n`)},2000);
  const stop=process.env.VERCEL&&setTimeout(()=>res.end(),25000);
  req.on('close',()=>{clearInterval(id);clearTimeout(stop)})});
app.get('/api/ml/info',(req,res)=>res.json({algo:'Logistic Regression (gradient descent, from scratch)',cols:ml.cols,metrics:ml.metrics,weights:ml.weights,sample:ml.sample}));
app.post('/api/ml/predict',(req,res)=>{const x=ml.F.map(f=>+req.body[f]);if(x.some(Number.isNaN))return res.status(400).json({error:'bad input'});const p=ml.predict(x);res.json({probability:p,label:p>=.5?'Will purchase':'Will not purchase'})});
if(require.main===module)app.listen(5000,()=>console.log('API on http://localhost:5000'));
module.exports=app;
