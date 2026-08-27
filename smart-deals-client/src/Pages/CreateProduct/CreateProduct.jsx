import React from "react";
import { Link } from "react-router";

const CreateProduct = () => {
  return (
    <div className="min-h-screen bg-base-200 py-8 px-4">
      {/* Back to Products */}
      <div className="max-w-4xl mx-auto mb-2">
        <Link
          to="/"
          className="text-sm text-base-content hover:text-primary transition"
        >
          ← Back To Products
        </Link>
      </div>

      {/* Heading */}
      <div className="text-center mb-6">
        <h1 className="text-3xl md:text-4xl font-bold">
          Create{" "}
          <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
            A Product
          </span>
        </h1>
      </div>

      {/* Form Card */}
      <div className="max-w-2xl mx-auto bg-base-100 rounded-lg shadow-lg p-5 md:p-6">
        <form  className="space-y-4">
          {/* Title + Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">
                <span className="label-text text-xs font-medium">Title</span>
              </label>

              <input
                type="text"
                name="title"
                placeholder="e.g. Yamaha Fz Guitar for Sale"
                className="input input-bordered input-sm w-full"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text text-xs font-medium">Category</span>
              </label>

              <select
                name="category"
                className="select select-bordered select-sm w-full"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select a Category
                </option>
                <option>Electronics</option>
                <option>Mobile</option>
                <option>Laptop</option>
                <option>Vehicle</option>
                <option>Furniture</option>
                <option>Fashion</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          {/* Minimum + Maximum Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">
                <span className="label-text text-xs font-medium">
                  Min Price You want to Sale ($)
                </span>
              </label>

              <input
                type="number"
                name="minPrice"
                placeholder="e.g. 185"
                className="input input-bordered input-sm w-full"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text text-xs font-medium">
                  Max Price You want to Sale ($)
                </span>
              </label>

              <input
                type="number"
                name="maxPrice"
                placeholder="Optional (default = Min Price)"
                className="input input-bordered input-sm w-full"
              />
            </div>
          </div>

          {/* Condition + Usage Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">
                <span className="label-text text-xs font-medium">
                  Product Condition
                </span>
              </label>

              <div className="flex items-center gap-6 mt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="condition"
                    value="Brand New"
                    className="radio radio-primary radio-sm"
                    defaultChecked
                  />
                  <span className="text-sm">Brand New</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="condition"
                    value="Used"
                    className="radio radio-primary radio-sm"
                  />
                  <span className="text-sm">Used</span>
                </label>
              </div>
            </div>

            <div>
              <label className="label">
                <span className="label-text text-xs font-medium">
                  Product Usage time
                </span>
              </label>

              <input
                type="text"
                name="usageTime"
                placeholder="e.g. 1 year 3 months"
                className="input input-bordered input-sm w-full"
              />
            </div>
          </div>

          {/* Product Image */}
          <div>
            <label className="label">
              <span className="label-text text-xs font-medium">
                Your Product Image URL
              </span>
            </label>

            <input
              type="url"
              name="productImage"
              placeholder="https://..."
              className="input input-bordered input-sm w-full"
              required
            />
          </div>

          {/* Seller Name + Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">
                <span className="label-text text-xs font-medium">
                  Seller Name
                </span>
              </label>

              <input
                type="text"
                name="sellerName"
                placeholder="e.g. Arshan Roasters"
                className="input input-bordered input-sm w-full"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text text-xs font-medium">
                  Seller Email
                </span>
              </label>

              <input
                type="email"
                name="sellerEmail"
                placeholder="e.g. seller@gmail.com"
                className="input input-bordered input-sm w-full"
                required
              />
            </div>
          </div>

          {/* Contact + Seller Image */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">
                <span className="label-text text-xs font-medium">
                  Seller Contact
                </span>
              </label>

              <input
                type="tel"
                name="sellerContact"
                placeholder="e.g. +1-555-1234"
                className="input input-bordered input-sm w-full"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text text-xs font-medium">
                  Seller Image URL
                </span>
              </label>

              <input
                type="url"
                name="sellerImage"
                placeholder="https://..."
                className="input input-bordered input-sm w-full"
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="label">
              <span className="label-text text-xs font-medium">Location</span>
            </label>

            <input
              type="text"
              name="location"
              placeholder="City, Country"
              className="input input-bordered input-sm w-full"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="label">
              <span className="label-text text-xs font-medium">
                Simple Description about your Product
              </span>
            </label>

            <textarea
              name="description"
              rows="4"
              placeholder="e.g. I bought this product 3 month ago. did not used more than 1/2 time. actually learning guitar is so tough...."
              className="textarea textarea-bordered w-full resize-none"
              required
            ></textarea>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary w-full border-0 bg-linear-to-r from-primary to-secondary text-white"
          >
            Create A Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
