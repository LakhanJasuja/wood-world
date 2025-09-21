import PlywoodCardList from "./PlywoodCardList.jsx";
import { plywoodProducts } from "./data/PlywoodData";
import './ExplorePlywoodCss.css';
import { useState } from "react";

const ExplorePlywood = ( { onClose }) => {
    const [itemsInCart, setItemsInCart] = useState([]);
    const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
    const [plywoods, setPlywoods] = useState(plywoodProducts);

    function onAddItem(e) {
        setItemsInCart([...itemsInCart, e.target.value]);
    }

    // function handleCartClick() {
    //     console.log("items in cart is : " + itemsInCart);
    // }

    function toggleFilterDropdown() {
        setIsFilterDropdownOpen(!isFilterDropdownOpen);
    }

    function handleSearchChange(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        if (searchTerm === '') {
            // If search is empty, show all products
            setPlywoods(plywoodProducts);
        } else {
            // Filter products that match the search term prefix
            const filteredPlywoods = plywoodProducts.filter((plywood) => {
                return plywood.name.toLowerCase().startsWith(searchTerm);
            });
            setPlywoods(filteredPlywoods);
        }
    }

    function handleFilterSelect(filterType) {
        console.log("Selected filter:", filterType);
        setIsFilterDropdownOpen(false);
        if (filterType === "price-asc") {
            console.log("sorting by asc");
            const newPlywoods = [...plywoods]; // Create a proper copy
            newPlywoods.sort((a, b) => {
                // Extract numeric value from price string (₹2,500 -> 2500)
                const priceA = parseInt(a.price.replace(/[₹,]/g, ''));
                const priceB = parseInt(b.price.replace(/[₹,]/g, ''));
                return priceA - priceB; // Ascending order
            });
            setPlywoods(newPlywoods);
        } else if (filterType === "price-desc") {
            console.log("sorting by desc");
            const newPlywoods = [...plywoods]; // Create a proper copy
            newPlywoods.sort((a, b) => {
                // Extract numeric value from price string (₹2,500 -> 2500)
                const priceA = parseInt(a.price.replace(/[₹,]/g, ''));
                const priceB = parseInt(b.price.replace(/[₹,]/g, ''));
                return priceB - priceA; // Descending order
            });
            setPlywoods(newPlywoods);
        } else if (filterType === "clear") {
            setPlywoods(plywoodProducts); // Reset to original data
        }
        // Add filter logic here
    }

    return <>
        <div className="plywood-nav">
            <input placeholder="Search..." onChange={handleSearchChange} />
            <div className="filter-dropdown">
                <button className="filter-button" onClick={toggleFilterDropdown}>
                    <span>Filters</span>
                    <span className={`dropdown-arrow ${isFilterDropdownOpen ? 'open' : ''}`}>▼</span>
                </button>
                {isFilterDropdownOpen && (
                    <div className="dropdown-menu">
                        <div className="dropdown-item" onClick={() => handleFilterSelect('category')}>
                            By Category
                        </div>
                        <div className="dropdown-item" onClick={() => handleFilterSelect('price-asc')}>
                            By Price (Asc)
                        </div>
                        <div className="dropdown-item" onClick={() => handleFilterSelect('price-desc')}>
                            By Price (Desc)
                        </div>
                        <div className="dropdown-item" onClick={() => handleFilterSelect('thickness')}>
                            By Thickness
                        </div>
                        <div className="dropdown-item" onClick={() => handleFilterSelect('clear')}>
                            Clear Filters
                        </div>
                    </div>
                )}
            </div>
            <button className="cart-button">
                <span className="cart-icon">🛒</span>
                <span className="cart-count">{itemsInCart.length}</span>
            </button>
            {/* <button onClick={onClose}>Back</button> */}
        </div>
        <h1>Our Plywood Collection</h1>
        <PlywoodCardList onAddItem = {onAddItem} plywoodProducts = {plywoods}/>
    </>;
}
 
export default ExplorePlywood;
