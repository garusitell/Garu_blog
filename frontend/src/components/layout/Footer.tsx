import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <div className="footer-links">
                    <a href="/privacy">개인정보처리방침</a>
                    <span className="divider">|</span>
                    <a href="/contact">문의하기</a>
                </div>
                <div className="footer-copyright">
                    © {new Date().getFullYear()} Blog Project. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
