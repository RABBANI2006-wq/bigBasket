// Generates ml/dataset.csv (seeded, reproducible). Run: node ml/generate.js
const fs=require('fs');let s=42;const r=()=>(s=(s*16807)%2147483647)/2147483647;
const rows=['age,cart_items,hour,discount,is_member,past_orders,purchased'];
for(let i=0;i<500;i++){const age=18+Math.floor(r()*48),cart=1+Math.floor(r()*15),hour=Math.floor(r()*24),disc=Math.floor(r()*31),mem=r()<.4?1:0,past=Math.floor(r()*40);
  const z=-3.2+.18*cart+.09*disc+1.1*mem+.05*past-.012*Math.abs(hour-19)*2+(r()-.5)*1.6;
  rows.push([age,cart,hour,disc,mem,past,r()<1/(1+Math.exp(-z))?1:0].join(','))}
fs.writeFileSync(__dirname+'/dataset.csv',rows.join('\n'));
