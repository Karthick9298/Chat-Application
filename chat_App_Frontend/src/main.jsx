import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from "./Context/AuthContext/AuthProvider.jsx"
import { SocketProvider } from "./Context/SocketContext/SocketProvider";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <SocketProvider>
        <App />
    </SocketProvider>
    </AuthProvider>
  </StrictMode>,
)
