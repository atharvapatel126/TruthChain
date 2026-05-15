import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Wallet } from 'lucide-react';

const Navbar = () => {
  const [account, setAccount] = useState('');
  const location = useLocation();

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(accounts[0]);
      } catch (err) {
        console.error("Wallet connection failed", err);
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="nav-brand">
          <Shield size={28} color="#3b82f6" />
          <span>TruthNode</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Feed</Link>
          <Link to="/submit" className={`nav-link ${location.pathname === '/submit' ? 'active' : ''}`}>Submit News</Link>
          <Link to="/dashboard" className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>Dashboard</Link>
          
          <button onClick={connectWallet} className="btn btn-primary">
            <Wallet size={18} />
            {account ? `${account.substring(0, 6)}...${account.substring(38)}` : 'Connect Wallet'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
