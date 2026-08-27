/* eslint-disable no-unused-vars */
import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../Context/AuthContext";

const Navbar = () => {
  const {user,logOut}=use(AuthContext)
  // console.log(user)

  const handleLogOut=()=>{
    logOut()
    .then(()=>{
      
    })
    .catch(error=>{
      console.log(error)
    })
  }

  const links = (
    <>
      <li>
        <NavLink to={"/"}>Home </NavLink>
      </li>
      <li>
        <NavLink to={"/allProducts"}>All Products</NavLink>
      </li>
         <li>
        <NavLink to={"/myProducts"}>My Products</NavLink>
      </li>
          <li>
        <NavLink to={"/myBids"}>My Bids</NavLink>
      </li>
          <li>
        <NavLink to={"/createProduct"}>Create Product</NavLink>
      </li>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl font-bold">
          <span>Smart</span>
          <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">Deals</span>
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end mr-5">
        {
          user? <Link to={'/'} className="btn bg-linear-to-r from-primary to-secondary text-white" onClick={handleLogOut}>Logout</Link>:<><Link 
          to={'/auth/login'} className="btn mr-3 bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">Login</Link>
        <Link to={'/auth/register'} className="btn bg-linear-to-r from-primary to-secondary text-white">Register</Link></>
        }
      </div>
    </div>
  );
};

export default Navbar;
