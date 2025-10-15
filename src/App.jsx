import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Search from './components/Search';
import Player from './components/Player';
import Sidebar from './components/Sidebar';

function App() {
  const [token, setToken] = useState('');
  const [currentTrack, setCurrentTrack] = useState(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const token = hash.substring(1).split("&").find(elem => elem.startsWith("access_token")).split("=")[1];
      setToken(token);
      window.location.hash = '';
      window.localStorage.setItem("token", token);
    } else {
      const storedToken = window.localStorage.getItem("token");
      if (storedToken) {
        setToken(storedToken);
      }
    }
  }, []);

  return (
    <div className="App">
      {!token ? (
        <Login />
      ) : (
        <Router>
          <div className="app-body">
            <Sidebar />
            <Routes>
              <Route path="/" element={<Dashboard token={token} setCurrentTrack={setCurrentTrack} />} />
              <Route path="/search" element={<Search token={token} setCurrentTrack={setCurrentTrack} />} />
            </Routes>
          </div>
          <Player currentTrack={currentTrack} token={token} />
        </Router>
      )}
    </div>
  );
}

export default App;