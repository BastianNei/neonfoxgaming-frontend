import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css';

// La API usa Basic Auth en memoria, por eso la sesión no se conserva tras recargar la página.
localStorage.removeItem('user');

createRoot(document.getElementById('root')).render(
 <StrictMode>
   <BrowserRouter>
     <App />
   </BrowserRouter>
 </StrictMode>,
)
