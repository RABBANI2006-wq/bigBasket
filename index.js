const express=require('express'),cors=require('cors');
const seed=require('./products');
const app=express();app.use(cors(),express.json());
let Product=null;
(async()=>{try{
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
  if(/deliver|slot|time/.test(t))reply='Standard delivery: today 9:00 AM - 11:00 AM. Orders above Rs 500 ship free.';
  else if(/offer|discount|deal/.test(t)){const b=[...l].sort((a,b)=>b.discount-a.discount)[0];reply=`Best deal now: ${b.emoji} ${b.name} at ${b.discount}% off!`;}
  else if(/pay|cod|upi/.test(t))reply='We accept UPI, cards, net banking and cash on delivery.';
  else if(/\b(hi|hello|hey)\b/.test(t))reply='Hello! I can help with products, offers, delivery and payments.';
  else{const w=t.split(/\W+/).filter(x=>x.length>2);const f=l.filter(p=>w.some(x=>p.name.toLowerCase().includes(x)||p.category.toLowerCase().includes(x))).slice(0,3);
    reply=f.length?'I found: '+f.map(p=>`${p.emoji} ${p.name} (Rs ${p.price})`).join(', '):'Try asking about offers, delivery, payments or a product name.';}
  res.json({reply});
});
app.listen(5000,()=>console.log('API on http://localhost:5000'));
