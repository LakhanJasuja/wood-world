const PlywoodCardList = ( {onAddItem, plywoodProducts} ) => {
    const plywoodCards = plywoodProducts.map(item => {
        return (
            <div key={item.id} className="product-card">
                <div className="product-image">
                    {item.image.startsWith('http') ? (
                        <img src={item.image} alt={item.name} className="product-img" />
                    ) : (
                        <span className="product-emoji">{item.image}</span>
                    )}
                </div>
                <div className="product-info">
                    <h3 className="product-name">{item.name}</h3>
                    <p className="product-description">{item.description}</p>
                    <div className="product-specifications">
                        <ul>
                            {item.specifications.map((spec, index) => (
                                <li key={index}>{spec}</li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="product-footer">
                    <span className="product-price">{item.price}</span>
                    <button className="add-to-cart-btn" value={item.id} onClick={onAddItem}>Add to Cart</button>
                </div>
            </div>
        );
    });

    return ( 
        <div className="plywood-content">
            <div className="products-grid">
                {plywoodCards}
            </div>
        </div>
    );
}
 
export default PlywoodCardList;
