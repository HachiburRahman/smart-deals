/* eslint-disable no-unused-vars */
import React from "react";
import { FaSearch, FaTag } from "react-icons/fa";

const Banner = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50">
      
      {/* Left decorative curves */}
      <div className="absolute -left-32 top-16 h-80 w-80 opacity-40">
        <div className="absolute h-72 w-72 rounded-[45%] border border-purple-300 rotate-12"></div>
        <div className="absolute left-4 h-72 w-72 rounded-[45%] border border-purple-300 rotate-12"></div>
        <div className="absolute left-8 h-72 w-72 rounded-[45%] border border-purple-300 rotate-12"></div>
        <div className="absolute left-12 h-72 w-72 rounded-[45%] border border-purple-300 rotate-12"></div>
        <div className="absolute left-16 h-72 w-72 rounded-[45%] border border-purple-300 rotate-12"></div>
        <div className="absolute left-20 h-72 w-72 rounded-[45%] border border-purple-300 rotate-12"></div>
      </div>

      {/* Right decorative curves */}
      <div className="absolute -right-32 top-16 h-80 w-80 opacity-40">
        <div className="absolute h-72 w-72 rounded-[45%] border border-cyan-300 -rotate-12"></div>
        <div className="absolute right-4 h-72 w-72 rounded-[45%] border border-cyan-300 -rotate-12"></div>
        <div className="absolute right-8 h-72 w-72 rounded-[45%] border border-cyan-300 -rotate-12"></div>
        <div className="absolute right-12 h-72 w-72 rounded-[45%] border border-cyan-300 -rotate-12"></div>
        <div className="absolute right-16 h-72 w-72 rounded-[45%] border border-cyan-300 -rotate-12"></div>
        <div className="absolute right-20 h-72 w-72 rounded-[45%] border border-cyan-300 -rotate-12"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex min-h-[500px] max-w-6xl flex-col items-center justify-center px-4 py-16 text-center">

        {/* Heading */}
        <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-slate-800 sm:text-5xl md:text-6xl">
          Deal Your{" "}
          <span className="bg-gradient-to-r from-purple-500 to-violet-600 bg-clip-text text-transparent">
            Products
          </span>
          <br />
          In A{" "}
          <span className="bg-gradient-to-r from-purple-500 to-violet-600 bg-clip-text text-transparent">
            Smart
          </span>{" "}
          Way!
        </h1>

        {/* Description */}
        <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
          SmartDeals helps you sell, resell, and shop from trusted local
          sellers — all in one place!
        </p>

        {/* Search */}
        <div className="mt-7 flex w-full max-w-xl items-center overflow-hidden rounded-full bg-white shadow-lg ring-1 ring-slate-100">
          <input
            type="text"
            placeholder="Search for Products, Categories..."
            className="h-12 min-w-0 flex-1 bg-transparent px-5 text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />

          <button className="flex h-12 w-14 shrink-0 items-center justify-center bg-gradient-to-r from-purple-500 to-violet-600 text-white transition hover:from-purple-600 hover:to-violet-700">
            <FaSearch />
          </button>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">

          <button className="btn border-0 bg-gradient-to-r from-purple-500 to-violet-600 px-5 text-white shadow-md hover:from-purple-600 hover:to-violet-700">
            Watch All Products
          </button>

          <button className="btn btn-outline border-purple-400 px-5 text-purple-600 hover:border-purple-500 hover:bg-purple-500 hover:text-white">
            <FaTag />
            Post an Product
          </button>

        </div>
      </div>
    </section>
  );
};

export default Banner;