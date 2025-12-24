import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartPlus,
  faHeart,
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";
import { EcommContext } from "../../store/ecomprovider";

const ProductViewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, addToWishlist } = useContext(EcommContext);

  const product = products.find((p) => p._id === id);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Product not found
      </div>
    );
  }

  const quickDetails = product.description
    ? product.description
        .split(/[.\n]/)
        .map((p) => p.trim())
        .filter(Boolean)
        .slice(0, 6)
    : [];

  return (
    <div className="bg-white min-h-screen px-6 md:px-16 py-10">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <FontAwesomeIcon icon={faArrowLeft} />
        Back
      </button>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14">
        {/* LEFT: Image */}
        <div className="flex justify-center items-start">
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-w-lg object-contain"
          />
        </div>

        {/* RIGHT: Details */}
        <div>
          {/* Badge */}
          <span className="inline-block bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full mb-3">
            HOT
          </span>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            {product.name}
          </h1>

          {/* Quick details */}
          {quickDetails.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Quick details
              </p>
              <ul className="list-decimal list-inside text-gray-600 text-sm space-y-1">
                {quickDetails.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Price */}
          <div className="mb-6">
            <p className="text-3xl font-bold text-blue-600">
              ₹{product.price.toFixed(2)}
            </p>
            <p className="text-sm text-gray-500">(exc. GST)</p>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border rounded-lg overflow-hidden">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-4 py-2 text-lg"
              >
                −
              </button>
              <span className="px-4 py-2">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="px-4 py-2 text-lg"
              >
                +
              </button>
            </div>
          </div>

          {/* 🔹 50% + 50% ACTION BUTTONS */}
          <div className="flex gap-4 mb-4">
            <button
              onClick={() => addToCart(product._id, qty)}
              className="w-1/2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <FontAwesomeIcon icon={faCartPlus} />
              Add to Cart
            </button>

            <button
              className="w-1/2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
            >
              Buy Now
            </button>
          </div>

          {/* Wishlist */}
          <button
            onClick={() => addToWishlist(product._id)}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-600"
          >
            <FontAwesomeIcon icon={faHeart} />
            Add to wishlist
          </button>

          {/* Payment */}
          <div className="mt-6 text-sm text-gray-500">
            Payment Methods:{" "}
            <span className="font-semibold text-blue-600">Razorpay</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductViewPage;
