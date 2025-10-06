import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Register from './components/Register';
import './App.css'; // opsional jika kamu punya styling tambahan

function App() {
  const [page, setPage] = useState('login'); // kontrol halaman aktif
  const [user, setUser] = useState(null); // simpan user setelah login

  const handleLogin = (userData) => {
    setUser(userData);
    setPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setPage('login');
  };

  return (
    <div className="app-container">
      {user ? (
        <>
          <Header onLogout={handleLogout} />
          <div className="main-content">
            <Sidebar onNavigate={setPage} />
            {page === 'dashboard' && <Dashboard user={user} />}
          </div>
        </>
      ) : (
        <>
          {page === 'login' && <Login onLogin={handleLogin} onSwitch={() => setPage('register')} />}
          {page === 'register' && <Register onRegister={() => setPage('login')} />}
        </>
      )}
    </div>
  );
}

export default App;
