import React,{createContext,useContext,useReducer} from 'react';
// Context API + useReducer: theme and page navigation
const Ctx=createContext();
const reducer=(s,a)=>a.type==='theme'?{...s,dark:!s.dark}:a.type==='view'?{...s,view:a.view}:s;
export const UIProvider=({children})=>{const v=useReducer(reducer,{dark:false,view:'shop'});return<Ctx.Provider value={v}>{children}</Ctx.Provider>};
export const useUI=()=>useContext(Ctx);
