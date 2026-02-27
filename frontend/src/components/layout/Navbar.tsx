import React from 'react';
import { Search, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar: React.FC = () => {
    return (
        <nav className="navbar">
            <div className="container navbar-inner">
                <div className="navbar-logo">
                    <a href="/">
                        <span className="logo-text">Garu's</span>
                        <span className="logo-accent">BLOG</span>
                    </a>
                </div>
                <div className="navbar-menu">
                    <ul className="menu-list">
                        <li><a href="/" className="active">전체</a></li>
                        <li><a href="/category/backend">백엔드</a></li>
                        <li><a href="/category/server">서버</a></li>
                        <li><a href="/category/ai">AI</a></li>
                    </ul>
                </div>
                <div className="navbar-actions">
                    <button className="icon-button"><Search size={20} /></button>
                    <button className="icon-button mobile-only"><Menu size={20} /></button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
