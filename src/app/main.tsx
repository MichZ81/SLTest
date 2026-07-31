import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { worker } from '../mock/browser.js';
import './index.css';
import App from './App.tsx';

if(import.meta.env.MODE === 'development') {
  console.log('worker');
  worker.start();
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
