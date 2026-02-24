import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App'
import './assets/css/styles.css'
declare global { interface Window { Liferay: any }}

const root = createRoot(document.getElementById('root') as HTMLElement)
root.render(<StrictMode><App/></StrictMode>)
