import React from 'react';import {createRoot} from 'react-dom/client';import {Provider} from 'react-redux';
import App from './App';import {store} from './store/cartSlice';import {UIProvider} from './context/UIContext';
createRoot(document.getElementById('root')).render(<Provider store={store}><UIProvider><App/></UIProvider></Provider>);
