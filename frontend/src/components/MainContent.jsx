import React, { useContext, useState } from "react";
import ProductCard from "./ProductCard";
import { EcommContext } from "../../store/ecomprovider";

const ITEMS_PER_ROW = 5;

const MainContent = () => {
  const {
    products,
    filteredProducts,
    filteredCategory,
    handleCategorySelect,
    addToCart,
    handleProductClick,
    addToWishlist,
  } = useContext(EcommContext);

  const [expandedCategories, setExpandedCategories] = useState({});

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const groupedProducts =
    filteredCategory === "All"
      ? categories
          .filter((c) => c !== "All")
          .reduce((acc, category) => {
            acc[category] = products.filter((p) => p.category === category);
            return acc;
          }, {})
      : {
          [filteredCategory]: filteredProducts,
        };

  const toggleCategory = (category) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  return (
    <main className="container mx-auto px-4 py-8" style={{ userSelect: "none" }}>
      {/* ================= POPULAR CATEGORIES ================= */}
      
<section className="mb-16">
  <h2 className="text-2xl font-semibold mb-6">Popular categories</h2>

  <div
    className="
      flex gap-4 overflow-x-auto pb-2 hide-scrollbar
      md:grid md:grid-cols-3 lg:grid-cols-5 md:gap-6 md:overflow-visible
    "
  >
    {/* 🔹 All Products Card */}
    <div
      onClick={() => handleCategorySelect("All")}
      className="cursor-pointer transition-transform hover:-translate-y-1 flex-shrink-0"
      style={{
        width: "180px",
        height: "200px",
        borderRadius: "20px",
        background:
          "linear-gradient(180deg, #569FD6 0%, #B9E2FA 100%)",
      }}
    >
      <div className="p-3">
        <div className="grid grid-cols-2 grid-rows-2 gap-1 bg-white rounded-xl p-2 h-[110px]">
          {products.slice(0, 4).map((p, i) => (
            <div
              key={i}
              className="flex items-center justify-center overflow-hidden rounded-md bg-gray-100"
            >
              <img
                src={p.image}
                alt="All products"
                className="object-contain max-h-full"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="px-4">
        <p className="text-sm font-semibold text-gray-900">
          All Products
        </p>
        <p className="text-xs text-gray-700">
          {products.length} items
        </p>
      </div>
    </div>

    {/* 🔹 Individual Category Cards */}
    {categories
      .filter((c) => c !== "All")
      .map((category, index) => {
        const categoryProducts = products.filter(
          (p) => p.category === category
        );

        const images = categoryProducts
          .slice(0, 4)
          .map((p) => p.image);

        return (
          <div
            key={index}
            onClick={() => handleCategorySelect(category)}
            className="cursor-pointer transition-transform hover:-translate-y-1 flex-shrink-0"
            style={{
              width: "180px",
              height: "200px",
              borderRadius: "20px",
              background:
                "linear-gradient(180deg, #569FD6 0%, #B9E2FA 100%)",
            }}
          >
            <div className="p-3">
              <div className="grid grid-cols-2 grid-rows-2 gap-1 bg-white rounded-xl p-2 h-[110px]">
                {images.map((img, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-center overflow-hidden rounded-md bg-gray-100"
                  >
                    <img
                      src={img}
                      alt={category}
                      className="object-contain max-h-full"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="px-4">
              <p className="text-sm font-semibold text-gray-900">
                {category}
              </p>
              <p className="text-xs text-gray-700">
                {categoryProducts.length} items
              </p>
            </div>
          </div>
        );
      })}
  </div>
</section>


      {/* ================= PRODUCT SECTIONS ================= */}
      {Object.entries(groupedProducts).map(([category, items]) => {
        const isExpanded = expandedCategories[category];
        const visibleItems = isExpanded
          ? items
          : items.slice(0, ITEMS_PER_ROW);

        return (
          <section key={category} className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">{category}</h2>

              {items.length > ITEMS_PER_ROW && (
                <button
                  onClick={() => toggleCategory(category)}
                  className="text-sm text-blue-600 hover:underline transition-colors"
                >
                  {isExpanded ? "Collapse" : "More products"}
                </button>
              )}
            </div>

            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                isExpanded
                  ? "max-h-[2000px] opacity-100 translate-y-0"
                  : "max-h-[420px] opacity-95 -translate-y-1"
              }`}
            >
              <div
                className="grid gap-4 justify-start"
                style={{
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(200px, max-content))",
                }}
              >
                {visibleItems.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    onAddToCart={addToCart}
                    onProductClick={handleProductClick}
                    onAddToWishlist={addToWishlist}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </main>
  );
};

export default MainContent;
