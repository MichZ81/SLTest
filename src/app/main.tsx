import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { worker } from '../mock/browser.js';
import './index.css';
import App from './App.tsx';

if(import.meta.env.MODE === 'development') {
  console.log('worker');
  worker.start();
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Failed to find the root element. Make sure there is a div with id="root" in your HTML.');
}
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
