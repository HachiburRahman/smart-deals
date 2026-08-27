/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard";



const AllProducts = () => {

    const [allProducts,setAllProducts]=useState([])

    useEffect(()=>{
        fetch('http://localhost:3000/products')
        .then(res=>res.json())
        .then(data=>{
            console.log('after get all data',data)
            setAllProducts(data)
        })
    },[])
  return (
    <div className="mt-8 w-10/12 mx-auto">
      <div >
        <h1 className="font-bold text-5xl text-center">
          All <span className="text-primary">Products</span>
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
        {
            allProducts.map(product=><ProductCard key={product._id} product={product}></ProductCard>)
        }
      </div>
    </div>
  );
};

export default AllProducts;
