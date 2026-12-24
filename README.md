# BigBasket MERN + GenAI (RAG chatbot, 3D UI, Redux/Zustand/Context)

Open **http://localhost:3000** only (the API runs behind the React dev proxy; you never need to open it).

## Run (Node 18+, from this folder)
    npm install && npm run install-all
    npm start

## Pages
- Shop: 3D hero, filters, basket, regex-validated checkout, live order feed, RAG chatbot (bottom right)
- Learn (top bar): Curriculum with 95 searchable topics in 14 sections, Hooks & Async Lab, DOM/Storage/JSON Lab
- The chatbot answers any curriculum topic from the same data (server/data/curriculum.js)

## What is inside
| Area | Where |
|---|---|
| RAG pipeline (tokenize, TF-IDF embeddings, vector store, cosine search, augment, generate, sources) | server/rag.js, server/data/knowledge.js |
| ML dataset / content-based recommender | server/products.js, GET /api/recommend/:id |
| Real-time feed (Server-Sent Events) | GET /api/live, client/src/components/Live.js |
| Redux Toolkit (cart), Zustand (chat), Context + useReducer (theme, nav) | client/src/store, client/src/context |
| React hooks: useState, useReducer, useMemo, useCallback, useRef, useImperativeHandle, useLayoutEffect, useContext, useDeferredValue, useTransition, useId, useSyncExternalStore, useEffect + custom hooks | client/src/components/Learn.js, client/src/hooks |
| Debounce, throttle, Promise.all/race/allSettled, lazy loading, code splitting, AbortController cleanup | App.js, Learn.js, hooks |
| Regex validation (client + server) | client/src/utils/validators.js, POST /api/checkout |
| 3D animation, dark mode, responsive layout | Hero3D.js, App.css |
| Gen AI page (20 topics + demos), ML tab (dataset, trained model, predictor) | client/src/components/GenAI.js, ML.js, server/ml |
| Full topic map | CONCEPTS.md |
| TypeScript concepts: `npm run ts` | typescript-concepts/ |
| ES6+, closures, OOP, array methods, JSON, async: `node js-concepts/es6-advanced.js` | js-concepts/ |

Chat tips: "what is RAG?", "explain embeddings", "delivery time", "best offers". Expand "RAG pipeline" under a bot reply.
No API key needed. To use a real LLM, send `prompt` from `rag.ask()` to your provider.
