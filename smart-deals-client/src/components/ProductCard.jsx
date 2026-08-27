import React, { use } from "react";
import { Link } from "react-router";

const ProductCard = ({product}) => {

    const {image,title,price_min,price_max,usage,_id}=product
  return (
    <div className="card bg-base-100 w-full shadow-sm p-4">
      <figure>
        <img
        className="h-50 w-full object-cover"
          src={image}
          alt="Shoes"
        />
      </figure>
      <div className="space-y-1 mt-2">
        <h2 className="text-lg font-bold">{title} </h2>
        <h2 className="text-lg font-bold">[{usage}]</h2>
        <p className="text-primary">
         ${price_min}-${price_max}
        </p>
        <div className="card-actions justify-end">
          <Link to={`/productDetails/${_id}`} className=" w-full btn btn-primary">View Details</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
