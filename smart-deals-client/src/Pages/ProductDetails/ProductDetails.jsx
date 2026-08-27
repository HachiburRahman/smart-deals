import React, { use, useEffect, useRef, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import Swal from "sweetalert2";

const ProductDetails = () => {
  const product = useLoaderData();

  const [bids, setBids] = useState([]);

  const {
    _id,
    image,
    title,
    category,
    price_min,
    price_max,
    description,
    condition,
    usage,
    seller_name,
    seller_image,
    seller_email,
    location,
    contact,
    status,
    created_at,
  } = product;

  useEffect(() => {
    fetch(`http://localhost:3000/product/bids/${_id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("after find all bids", data);
        const sortedBids=data.sort((a,b)=>b.bid_price - a.bid_price)
        setBids(sortedBids);
      });
  }, [_id]);

  const { user } = use(AuthContext);
  //   console.log(user)
  const handleModalRef = useRef(null);

  const handleBidModal = () => {
    handleModalRef.current.showModal();
  };
  const handleCloseModal = () => {
    handleModalRef.current.close();
  };
  const handleBidForm = (e) => {
    e.preventDefault();
    const name = e.target.buyerName.value;
    const email = e.target.buyerEmail.value;
    const image = e.target.buyerImage.value;
    const price = e.target.price.value;
    const mobileNo = e.target.contactInfo.value;
    console.log(name, email, image, price, mobileNo, _id);

    const newBid = {
      product: _id,
      buyer_name: name,
      buyer_email: email,
      buyer_contact: mobileNo,
      buyer_image: image,
      bid_price: price,
      status: status,
    };
    // console.log(newBid)
    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("after post bid", data);

        if (data.insertedId) {
          handleModalRef.current.close();
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500,
          });
          newBid._id = data.insertedId;
          console.log(newBid)
          const newBids = [...bids, newBid];
          newBids.sort((a,b) => b.bid_price - a.bid_price)
          
          setBids(newBids);
        }
      });
  };

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="w-11/12 md:w-10/12 lg:w-10/12 mx-auto">
        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-6 items-stretch">
          {/* =================================================
                         LEFT MAIN COLUMN
              ================================================= */}
          <div className="h-full flex flex-col">
            {/* Product Image */}
            <div className="bg-base-100 rounded-lg overflow-hidden">
              <img
                src={image}
                alt={title}
                className="w-full h-72 md:h-80 lg:h-68.75 object-cover"
              />
            </div>

            {/* Product Description */}
            <div className="card bg-base-100 shadow-sm mt-4 flex-1">
              <div className="card-body p-5">
                <h2 className="text-lg font-bold text-base-content">
                  Product Description
                </h2>

                {/* Condition + Usage */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 text-sm">
                  <p>
                    <span className="text-primary font-medium">
                      Condition :
                    </span>{" "}
                    <span className="font-semibold">{condition}</span>
                  </p>

                  <p>
                    <span className="text-primary font-medium">
                      Usage Time :
                    </span>{" "}
                    <span className="font-semibold">{usage}</span>
                  </p>
                </div>

                <div className="divider my-1"></div>

                <p className="text-sm text-base-content/60 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          </div>

          {/* =================================================
                         RIGHT MAIN COLUMN
              ================================================= */}
          <div className="h-full flex flex-col">
            {/* Back To Products */}
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-sm text-base-content hover:text-primary mb-2 w-fit"
            >
              ← Back To Products
            </Link>

            {/* Product Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-base-content">
              {title}
            </h1>

            {/* Category */}
            <div className="mt-2">
              <span className="badge badge-secondary badge-sm">{category}</span>
            </div>

            {/* Price */}
            <div className="card bg-base-100 shadow-sm mt-4">
              <div className="card-body p-4">
                <h2 className="text-xl font-bold text-green-600">
                  ${price_min}-${price_max}
                </h2>

                <p className="text-xs text-base-content/70 -mt-1">
                  Price starts from
                </p>
              </div>
            </div>

            {/* Product Details */}
            <div className="card bg-base-100 shadow-sm mt-4">
              <div className="card-body p-4">
                <h2 className="font-bold text-base-content">Product Details</h2>

                <div className="space-y-2 mt-2 text-xs">
                  <p>
                    <span className="font-semibold">Product ID:</span>
                    {_id}
                  </p>

                  <p>
                    <span className="font-semibold">Posted:</span> {created_at}
                  </p>
                </div>
              </div>
            </div>

            {/* Seller Information */}
            <div className="card bg-base-100 shadow-sm mt-4">
              <div className="card-body p-4">
                <h2 className="font-bold text-base-content">
                  Seller Information
                </h2>

                {/* Seller Profile */}
                <div className="flex items-center gap-3 mt-2">
                  <div className="avatar">
                    <div className="w-10 rounded-full">
                      <img src={seller_image} alt={seller_name} />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sm">{seller_name}</h3>

                    <p className="text-xs text-base-content/60">
                      {seller_email}
                    </p>
                  </div>
                </div>

                {/* Seller Details */}
                <div className="space-y-2 mt-3 text-xs">
                  <p>
                    <span className="font-semibold">Location:</span> {location}
                  </p>

                  <p>
                    <span className="font-semibold">Contact:</span> {contact}
                  </p>

                  <p>
                    <span className="font-semibold">Status:</span>{" "}
                    <span className="badge badge-warning badge-xs">
                      {status}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Buy Button */}
            <button
              type="button"
              className="btn btn-primary w-full mt-4"
              onClick={handleBidModal}
            >
              I Want Buy This Product
            </button>

            {/* DaisyUI Modal */}
            <dialog
              id="bid_modal"
              ref={handleModalRef}
              className="modal modal-bottom sm:modal-middle"
            >
              <div className="modal-box max-w-lg p-6 bg-white rounded-2xl shadow-xl">
                {/* Title */}
                <h3 className="font-bold text-xl text-center text-slate-800 mb-6">
                  Give Seller Your Offered Price
                </h3>

                {/* Form */}
                <form className="space-y-4" onSubmit={handleBidForm}>
                  {/* Row 1: Buyer Name & Buyer Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="form-control">
                      <label className="label pb-1">
                        <span className="label-text font-semibold text-slate-700 text-xs">
                          Buyer Name
                        </span>
                      </label>
                      <input
                        type="text"
                        name="buyerName"
                        defaultValue={user.displayName}
                        readOnly
                        required
                        className="input input-bordered w-full text-sm focus:outline-primary"
                      />
                    </div>

                    <div className="form-control">
                      <label className="label pb-1">
                        <span className="label-text font-semibold text-slate-700 text-xs">
                          Buyer Email
                        </span>
                      </label>
                      <input
                        type="email"
                        name="buyerEmail"
                        defaultValue={user.email}
                        readOnly
                        required
                        className="input input-bordered w-full text-sm focus:outline-primary"
                      />
                    </div>
                  </div>

                  {/* Row 2: Buyer Image URL */}
                  <div className="form-control">
                    <label className="label pb-1">
                      <span className="label-text font-semibold text-slate-700 text-xs">
                        Buyer Image URL
                      </span>
                    </label>
                    <input
                      type="url"
                      name="buyerImage"
                      placeholder="https://...your_img_url"
                      defaultValue={user.photoURL}
                      readOnly
                      className="input input-bordered w-full text-sm focus:outline-primary"
                    />
                  </div>

                  {/* Row 3: Place your Price */}
                  <div className="form-control">
                    <label className="label pb-1">
                      <span className="label-text font-semibold text-slate-700 text-xs">
                        Place your Price
                      </span>
                    </label>
                    <input
                      type="text"
                      name="price"
                      placeholder="e.g. Artisan Roasters"
                      required
                      className="input input-bordered w-full text-sm focus:outline-primary"
                    />
                  </div>

                  {/* Row 4: Contact Info */}
                  <div className="form-control">
                    <label className="label pb-1">
                      <span className="label-text font-semibold text-slate-700 text-xs">
                        Contact Info
                      </span>
                    </label>
                    <input
                      type="text"
                      name="contactInfo"
                      placeholder="e.g. +1-555-1234"
                      required
                      className="input input-bordered w-full text-sm focus:outline-primary"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="modal-action flex justify-end gap-3 pt-4">
                    <button
                      type="button"
                      className="btn btn-outline border-purple-400 text-purple-600 hover:bg-purple-50 hover:border-purple-500 hover:text-purple-700 px-6 font-medium"
                      onClick={handleCloseModal}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn bg-purple-600 hover:bg-purple-700 text-white border-none px-6 font-medium"
                    >
                      Submit Bid
                    </button>
                  </div>
                </form>
              </div>

              {/* Backdrop click to close */}
              <form method="dialog" className="modal-backdrop">
                <button>close</button>
              </form>
            </dialog>
          </div>
        </div>
        <div className="mt-20">
          <h1 className="text-xl font-bold">
            {" "}
            Bids For This Products:{" "}
            <span className="text-primary">{bids.length}</span>
          </h1>
          <div className="overflow-x-auto bg-base-100 my-10">
            <table className="table">
              {/* head */}
              <thead>
                <tr>
                  <th>SL No.</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Bid Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* row 1 */}
                {bids.slice(0,3).map((bid, index) => (
                  <tr key={index}>
                    <th>{index + 1}</th>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="mask mask-squircle h-12 w-12">
                            <img src={bid.buyer_image} alt={bid.buyer_name} />
                          </div>
                        </div>
                        <div>
                          <div className="font-bold">{bid.buyer_name}</div>
                        </div>
                      </div>
                    </td>
                    <td>{bid.buyer_email}</td>
                    <td>{bid.bid_price}</td>
                    <th>
                      <button className="btn btn-ghost btn-xs">details</button>
                    </th>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
