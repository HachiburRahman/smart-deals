/* eslint-disable no-unused-vars */
import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import Swal from "sweetalert2";

const MyBids = () => {
  const { user } = use(AuthContext);

  const [allMyBids, setAllMyBids] = useState([]);

  // Load all bids of the logged-in user
  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/mybids?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          console.log("all my bids", data);
          setAllMyBids(data);
        });
    }
  }, [user?.email]);

  // Remove bid
  const handleRemoveBid = (id) => {
    // First ask for confirmation
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      // If user confirms
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("after delete", data);

            if (data.deletedCount) {
              // Remove the deleted bid from the UI
              const remaining = allMyBids.filter(
                (bid) => bid._id !== id
              );

              setAllMyBids(remaining);

              // Show success message
              Swal.fire({
                title: "Deleted!",
                text: "Your bid has been deleted.",
                icon: "success",
              });
            }
          });
      }
    });
  };

  return (
    <div className="bg-base-200 py-8 min-h-screen">
      <h1 className="font-bold text-5xl text-center">
        My Bids:{" "}
        <span className="text-primary">
          {allMyBids.length}
        </span>
      </h1>

      <div className="overflow-x-auto mt-8 w-10/12 mx-auto bg-white rounded-lg shadow">
        <table className="table">
          {/* Table Head */}
          <thead>
            <tr>
              <th>SL No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Bid Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {allMyBids.map((bid, index) => (
              <tr key={bid._id}>
                <th>{index + 1}</th>

                {/* Buyer Name + Image */}
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={bid.buyer_image}
                          alt={bid.buyer_name}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="font-bold">
                        {bid.buyer_name}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Email */}
                <td>{bid.buyer_email}</td>

                {/* Bid Price */}
                <td>{bid.bid_price}</td>

                {/* Status */}
                <td>
                  {bid.status === "pending" ? (
                    <div className="badge badge-outline badge-warning">
                      {bid.status}
                    </div>
                  ) : (
                    <div className="badge badge-outline badge-success">
                      {bid.status}
                    </div>
                  )}
                </td>

                {/* Actions */}
                <th>
                  <button
                    className="btn btn-outline btn-error"
                    onClick={() => handleRemoveBid(bid._id)}
                  >
                    Remove
                  </button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBids;