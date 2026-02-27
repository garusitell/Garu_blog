import Navbar from './Navbar';
import Footer from './Footer';
import AIChatbot from '../ai/AIChatbot';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="app-wrapper">
            <Navbar />
            <main className="main-content">
                {children}
            </main>
            <Footer />
            <AIChatbot />
        </div>
    );
};

export default Layout;
