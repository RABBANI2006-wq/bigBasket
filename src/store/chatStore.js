import {create} from 'zustand';
// Zustand: lightweight chat state, no provider needed
export const useChat=create((set)=>({open:false,msgs:[{bot:true,text:'Hi! Ask about offers, delivery, or GenAI topics like RAG, embeddings, transformers.'}],
  toggle:()=>set(s=>({open:!s.open})),push:m=>set(s=>({msgs:[...s.msgs,m]}))}));
