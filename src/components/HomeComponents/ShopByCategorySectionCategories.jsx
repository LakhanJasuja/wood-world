import './ShopByCategorySectionCss.css';
import { useNavigate } from 'react-router-dom';

const ShopByCategorySectionCategories = ( {onOpenPlywood} ) => {
    const navigate = useNavigate();

    const handlePlywoodClick = () => {
        navigate('/plywood');
    };

    return ( 
        <div className="categories-grid">
                <div className="category-card plywood-card">
                    <span className="category-icon">🪵</span>
                    <h3 className="category-title">Plywood & Lumber</h3>
                    <ul className="category-items">
                        <li>Marine plywood</li>
                        <li>Commercial plywood</li>
                        <li>Decorative laminates</li>
                        <li>Solid wood planks</li>
                        <li>Engineered wood</li>
                    </ul>
                    <button className="category-btn" onClick={handlePlywoodClick}>Explore Plywood</button>
                </div>

                <div className="category-card hardware-card">
                    <span className="category-icon">🔧</span>
                    <h3 className="category-title">Hardware & Tools</h3>
                    <ul className="category-items">
                        <li>Screws, bolts & fasteners</li>
                        <li>Hinges & door hardware</li>
                        <li>Locks & security systems</li>
                        <li>Power tools & equipment</li>
                        <li>Hand tools & accessories</li>
                    </ul>
                    <button className="category-btn">Shop Hardware</button>
                </div>

                <div className="category-card kitchen-card">
                    <span className="category-icon">🗄️</span>
                    <h3 className="category-title">Kitchen Sets</h3>
                    <ul className="category-items">
                        <li>Modular kitchen cabinets</li>
                        <li>Kitchen countertops</li>
                        <li>Cabinet hardware & fittings</li>
                        <li>Kitchen storage solutions</li>
                        <li>Custom kitchen designs</li>
                    </ul>
                    <button className="category-btn">Explore Kitchens</button>
                </div>

                <div className="category-card doors-card">
                    <span className="category-icon">🚪</span>
                    <h3 className="category-title">Doors & Windows</h3>
                    <ul className="category-items">
                        <li>Wooden doors & frames</li>
                        <li>UPVC windows</li>
                        <li>Glass fittings & panels</li>
                        <li>Door handles & knobs</li>
                        <li>Window accessories</li>
                    </ul>
                    <button className="category-btn">Browse Doors</button>
                </div>
            </div>
     );
}
 
export default ShopByCategorySectionCategories;
