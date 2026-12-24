// TypeScript basics -> advanced. Compile: npx tsc   Run: node dist/concepts.js
const name: string = 'BB'; const n: number = 5; const ok: boolean = true;
const nums: number[] = [1, 2]; const tup: [string, number] = ['kg', 1];
enum Cat { Fruits = 'Fruits', Staples = 'Staples' }
let a: any = 1; let u: unknown = 'x'; if (typeof u === 'string') u.toUpperCase();
const log = (m: string): void => console.log(m);
const fail = (m: string): never => { throw new Error(m); };
function price(p: number, off: number = 0, tax?: number): number { return p * (1 - off / 100) + (tax ?? 0); }
interface Product { readonly id: number; name: string; brand?: string; category: Cat }
type ID = string | number;                       // union
type Timestamped = { at: Date };
type Order = Product & Timestamped;              // intersection
type Status = 'pending' | 'paid' | 'shipped';    // literal type
const o: Order = { id: 1, name: 'Rice', category: Cat.Staples, at: new Date() };
const s: Status = 'paid';
log(`${o.name} ${s} ${price(100, 10)} ${name}${n}${ok}${nums}${tup}${a}`);
export { fail, ID };
