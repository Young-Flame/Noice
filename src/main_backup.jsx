import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';

// Minimal test to diagnose blank page
function App() {
    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h1>Test: React is Working!</h1>
            <p>If you see this, the problem is in the main app code.</p>
            <p>Current time: {new Date().toLocaleTimeString()}</p>
        </div>
    );
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>
);
