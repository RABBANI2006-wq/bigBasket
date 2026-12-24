# Concepts guide (where each topic is in this project)

## Gen AI (20 topics) - client/src/components/GenAI.js, client/src/data/genai.js
Each topic has a definition, how it works and an example; live demos: tokenizer, RAG playground, zero/few-shot prompt, hallucination guard.

## RAG pipeline - server/rag.js
Chunk (data/knowledge.js) > tokenize > TF-IDF embeddings > in-memory vector store > cosine top-k > augmented prompt > grounded answer + sources.

## ML dataset - server/ml/
generate.js builds dataset.csv (500 rows). model.js trains logistic regression from scratch (train/test split, accuracy, precision, recall). API: GET /api/ml/info, POST /api/ml/predict. UI: ML tab.

## State management
Redux Toolkit store/cartSlice.js (cart) | Zustand store/chatStore.js (chat) | Context + useReducer context/UIContext.js (theme, tabs).

## Async + performance
Promise chaining, Promise.all/race/allSettled, debounce, throttle: components/Learn.js, hooks/index.js. Lazy loading + code splitting: React.lazy in App.js. Memory leaks: cleanup in useEffect (EventSource.close, AbortController.abort, clearTimeout). Custom error handling: try/catch + typed error responses in server routes.

## React hooks - Learn.js
useState, useReducer, useMemo, useCallback, useRef, useImperativeHandle, useLayoutEffect, useContext, useDeferredValue, useTransition, useId, useSyncExternalStore, useEffect, plus custom useDebounce/useThrottle/useLocalStorage/useEventSource.

## TypeScript - typescript-concepts/concepts.ts (npm run ts)
Annotations, primitives, arrays, tuples, enums, any/unknown/void/never, typed/optional/default params, return types, interfaces, optional/readonly props, unions, intersections, type aliases, literal types.

## ES6+ and JS - js-concepts/es6-advanced.js, dom-concepts.html
Destructuring, spread/rest, template literals, optional chaining, modules, arrow/callback/higher-order functions, closures, call/apply/bind, map/filter/reduce/find/some/every, sync vs async, callbacks, promises, async/await, try/catch, fetch, localStorage/sessionStorage, JSON.parse/stringify, dynamic elements, event delegation, traversal, forms, classes/inheritance/encapsulation, clean code.

## MERN
MongoDB (optional, auto fallback to sample data) | Express API server/index.js | React client | Node runtime. Real-time: SSE /api/live. Validation: regex on client and server.
