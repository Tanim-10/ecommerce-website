import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faHeart } from "@fortawesome/free-solid-svg-icons";

const ProductCard = ({
  product,
  onAddToCart,
  onProductClick,
  onAddToWishlist,
}) => {
  return (
    <div
      onClick={() => onProductClick(product._id)}
      className="bg-white cursor-pointer transition-shadow hover:shadow-lg group"
      style={{
        width: "190px",
        height: "350px",
        borderRadius: "20px",
        border: "1px solid #E5E7EB",
        overflow: "hidden",
      }}
    >
      {/* Image Section */}
      <div
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          height: "160px",
          backgroundColor: "#F9FAFB",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="max-h-[120px] object-contain transition-transform duration-300 ease-out group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="px-4 pt-3 pb-4 flex flex-col justify-between h-[140px]">
        <div>
          <h3 className="text-sm font-medium text-gray-900 leading-tight line-clamp-2">
            {product.name}
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            {product.category}
          </p>
        </div>

        {/* Price + Actions */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <p className="text-lg font-semibold text-blue-600">
              ₹{product.price.toFixed(2)}
            </p>
            <p className="text-xs text-gray-400">(exc. GST)</p>
          </div>

          <div className="flex items-center gap-2">
            {/* Wishlist */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToWishlist(product._id);
              }}
              className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center hover:bg-red-600 transition"
              aria-label="Add to wishlist"
            >
              <FontAwesomeIcon icon={faHeart} className="text-white text-sm" />
            </button>

            {/* Cart */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product._id);
              }}
              className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center hover:bg-blue-700 transition"
              aria-label="Add to cart"
            >
              <FontAwesomeIcon icon={faCartShopping} className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
