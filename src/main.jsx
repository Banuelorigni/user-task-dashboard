// ==========================================
// ENTRY POINT (Think: main() function or index.php)
// ==========================================
// This is where React app gets mounted to the DOM

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Mount React app to the DOM element with id="root"
// Think of this as starting your web server and binding to a port
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
