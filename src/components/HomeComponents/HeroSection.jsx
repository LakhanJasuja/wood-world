
import './HeroSectionCss.css';

const HeroSection = () => {
    return ( 
        <div className="hero-section">
            <div className="hero-content">
                <h1 className="hero-headline">
                    <span className="hero-icon">🪵</span>
                    Your Trusted Partner for Quality Plywood & Hardware
                </h1>
                <p className="hero-subheadline">
                    Serving builders, contractors, and DIY enthusiasts for over 20 years
                </p>
                <div className="hero-buttons">
                    <button className="btn-primary">Shop Now</button>
                    <button className="btn-secondary">Browse Products</button>
                </div>
            </div>
        </div> 
    );
}
 
export default HeroSection;
