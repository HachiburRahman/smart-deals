import React, { use } from 'react';
import ProductCard from './ProductCard';

const LatestProducts = ({latestProductsPromise}) => {
    const latestProducts=use(latestProductsPromise)
    console.log(latestProducts)
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 '>
            {
                latestProducts.map(product=><ProductCard key={product._id} product={product}></ProductCard>)
            }
            
        </div>
    );
};

export default LatestProducts;