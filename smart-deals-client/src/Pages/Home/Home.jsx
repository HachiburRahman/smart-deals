/* eslint-disable no-unused-vars */
import React, { Suspense } from "react";
import LatestProducts from "../../components/LatestProducts";
import Loading from "../Loading/Loading";
import Banner from "../../components/Navbar/Banner";

const latestProductsPromise = fetch(
  "http://localhost:3000/latest-product",
).then((res) => res.json());

const Home = () => {
  return (
    <div className="">
      <div>
        <Banner></Banner>
      </div>
      <div className="mt-8 w-10/12 mx-auto">
        <h2 className="font-bold text-5xl text-center">
          Latest <span className="text-primary">Products</span>
        </h2>
        <div className="mt-8 mx-auto">
          <Suspense fallback={<Loading></Loading>}>
            <LatestProducts
              latestProductsPromise={latestProductsPromise}
            ></LatestProducts>
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default Home;
