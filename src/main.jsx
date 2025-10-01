// Clear all persisted Redux state before anything else
localStorage.clear();

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { store, persistor } from './app/store';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import './index.css';
import 'antd/dist/reset.css';

// Always clear the persisted interview state on every app load (refresh or restart)
localStorage.removeItem('persist:candidates');
localStorage.removeItem('persist:interview');

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <App />
    </PersistGate>
  </Provider>
)