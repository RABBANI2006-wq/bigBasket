// Run: node js-concepts/es6-advanced.js
const {a,...rest}={a:1,b:2,c:3},[x,y=9]=[1],arr=[...[1,2],3],t=`sum=${a+x+y}`,deep=rest?.b?.z??'none';
const counter=()=>{let c=0;return()=>++c};const inc=counter();inc();                         // closure
const compose=(...f)=>v=>f.reduceRight((a,g)=>g(a),v);                                      // higher-order
function greet(g){return g+' '+this.n}const bound=greet.bind({n:'BB'}),viaCall=greet.call({n:'X'},'Hi'),viaApply=greet.apply({n:'Y'},['Yo']);
const d=[1,2,3,4];console.log(t,deep,inc(),compose(v=>v+1,v=>v*2)(3),bound('Hello'),viaCall,viaApply,
  d.map(v=>v*2),d.filter(v=>v%2),d.reduce((s,v)=>s+v,0),d.find(v=>v>2),d.some(v=>v>3),d.every(v=>v>0));
class Animal{#id=1;constructor(n){this.n=n}get id(){return this.#id}speak(){return this.n+' makes a sound'}}      // encapsulation
class Dog extends Animal{speak(){return super.speak()+': woof'}}console.log(new Dog('Rex').speak(),new Dog('R').id);
console.log(JSON.parse(JSON.stringify({ok:true})));
const retry=async(fn,n=3)=>{try{return await fn()}catch(e){if(n<1)throw e;return retry(fn,n-1)}};retry(async()=>'async/await ok').then(console.log);
