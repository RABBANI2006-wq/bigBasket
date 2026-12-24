// Logistic regression trained from scratch (gradient descent) on ml/dataset.csv
const fs=require('fs');
const lines=fs.readFileSync(__dirname+'/dataset.csv','utf8').trim().split('\n'),cols=lines[0].split(','),F=cols.slice(0,-1);
const data=lines.slice(1).map(l=>l.split(',').map(Number)),split=Math.floor(data.length*.8),train=data.slice(0,split),test=data.slice(split);
const mean=F.map((_,j)=>train.reduce((a,r)=>a+r[j],0)/train.length),sd=F.map((_,j)=>Math.sqrt(train.reduce((a,r)=>a+(r[j]-mean[j])**2,0)/train.length)||1);
const norm=x=>x.map((v,j)=>(v-mean[j])/sd[j]),sig=z=>1/(1+Math.exp(-z));
let w=F.map(()=>0),b=0;const X=train.map(r=>norm(r.slice(0,-1))),Y=train.map(r=>r[r.length-1]);
for(let e=0;e<800;e++){const gw=F.map(()=>0);let gb=0;X.forEach((x,i)=>{const err=sig(x.reduce((a,v,j)=>a+v*w[j],b))-Y[i];x.forEach((v,j)=>gw[j]+=err*v/X.length);gb+=err/X.length});w=w.map((v,j)=>v-.3*gw[j]);b-=.3*gb}
const predict=x=>sig(norm(x).reduce((a,v,j)=>a+v*w[j],b));
let tp=0,fp=0,fn=0,tn=0;test.forEach(r=>{const p=predict(r.slice(0,-1))>=.5?1:0,y=r[r.length-1];p&&y?tp++:p&&!y?fp++:!p&&y?fn++:tn++});
const metrics={rows:data.length,train:train.length,test:test.length,accuracy:+((tp+tn)/test.length).toFixed(3),precision:+(tp/((tp+fp)||1)).toFixed(3),recall:+(tp/((tp+fn)||1)).toFixed(3),confusion:{tp,fp,fn,tn}};
module.exports={F,metrics,weights:F.map((f,j)=>({feature:f,weight:+w[j].toFixed(3)})),sample:data.slice(0,8),cols,predict:x=>+predict(x).toFixed(3)};
