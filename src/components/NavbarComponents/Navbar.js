import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();
    
    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <h1>🪵 Wood World</h1>
                <span className="tagline">Your Hardware & Plywood Experts</span>
            </div>
            <div className="links">
                <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
                <Link to="/products" className={isActive('/products') ? 'active' : ''}>Products</Link>
                <Link to="/plywood" className={isActive('/plywood') ? 'active' : ''}>Plywood</Link>
                <Link to="/hardware" className={isActive('/hardware') ? 'active' : ''}>Hardware</Link>
                <Link to="/services" className={isActive('/services') ? 'active' : ''}>Services</Link>
                <Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link>
                <Link to="/contact" className={`contact-btn ${isActive('/contact') ? 'active' : ''}`}>Contact Us</Link>
            </div>
        </nav>
    );
}
 
export default Navbar;
