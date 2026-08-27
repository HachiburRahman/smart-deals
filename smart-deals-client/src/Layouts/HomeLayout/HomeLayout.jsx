/* eslint-disable no-unused-vars */
import React from "react";
import Navbar from "../../components/Navbar/Navbar";

import { Outlet } from "react-router";
import Banner from "../../components/Navbar/Banner";
import Footer from "../../components/Footer";

const HomeLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header>
        <Navbar />
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="">
        <Footer />
      </footer>
    </div>
  );
};

export default HomeLayout;
