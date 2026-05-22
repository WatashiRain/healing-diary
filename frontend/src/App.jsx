import React, { useState } from 'react';
import RainEffect from './components/RainEffect';
import AudioPlayer from './components/AudioPlayer';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

export default function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

    return (
        <div className="min-h-screen relative w-full">
            {/* Hiệu ứng nền tĩnh lặng luôn bật */}
            <RainEffect />
            <AudioPlayer />

            {isAuthenticated ? (
                <Dashboard onLogout={() => { localStorage.removeItem('token'); setIsAuthenticated(false); }} />
            ) : (
                <Login onLoginSuccess={() => setIsAuthenticated(true)} />
            )}
        </div>
    );
}