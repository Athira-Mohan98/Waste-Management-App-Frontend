import React from 'react'
import { StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ThemeProvider } from './Components/ThemeContext.jsx'; 
import ContextShare from './Context/ContextShare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
     <ThemeProvider>
      <GoogleOAuthProvider clientId="954881699016-3h6f34kvr3flune6ci1e2vv81cvobsh5.apps.googleusercontent.com">
         <ContextShare>
        <App />
        </ContextShare>
        </GoogleOAuthProvider>
        </ThemeProvider>
    
  </BrowserRouter>
  </StrictMode>
)
