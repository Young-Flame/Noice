import { createRoot } from 'react-dom/client';
import RouterConfig from './routes/RouterConfig.jsx';
import { StrictMode } from 'react';
import "./assets/global.css"
import { AppProvider } from './context/AppContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <RouterConfig />
    </AppProvider>
  </StrictMode>
)
