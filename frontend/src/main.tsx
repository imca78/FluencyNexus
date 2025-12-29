/**
 * @fileoverview Application entry point.
 */

// React import removed to satisfy noUnusedLocals
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

console.log('App starting...');
const debugDiv = document.createElement('div');
debugDiv.innerHTML = 'JS EXECUTING';
debugDiv.style.cssText = 'position:fixed;top:50px;left:0;z-index:9999;background:green;color:white;padding:10px;';
document.body.appendChild(debugDiv);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <>
    <div style={{ position: 'fixed', top: 0, left: 0, zIndex: 9999, background: 'red', color: 'white', padding: '10px' }}>
      REACT IS LOADING...
    </div>
    <App />
  </>
);
