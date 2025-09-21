import ShopByCategorySectionHeader from './ShopByCategorySectionHeader.jsx';
import ShopByCategorySectionCategories from './ShopByCategorySectionCategories.jsx';

const ShopByCategorySection = () => {
    return ( 
        <section className="featured-categories">
            <ShopByCategorySectionHeader />
            <ShopByCategorySectionCategories/>
        </section>
    );
}
 
export default ShopByCategorySection;
