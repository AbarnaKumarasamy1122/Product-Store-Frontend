import React, { useState, useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../../redux/slices/productSlice";
import search from "/images/all-products/search.png";
import product from "/images/all-products/product.png";
import arrowleft from "/images/all-products/arrowleft.svg";
import arrowright from "/images/all-products/arrowright.svg";
import tik from "/images/all-products/tik.png";
import Navbar from "../navbar/Navbar";
import FilterBar from "../common/FilterBar";

const AllProducts = () => {
  const dispatch = useDispatch();
  const { items: apiProducts } = useSelector((state) => state.products);
  const categories = [
    "Grocery",
    "Bakery",
    "Dairy",
    "Produce",
    "Frozen Foods",
    "Snacks",
    "Electronics",
    "Clothing",
    "Home Appliances",
    "Books",
    "Toys",
    "Sports Equipment",
    "Beauty Products",
  ];

  const transactions = [
    "Category",
    "Stock Type",
    "Stock Status",
    "Brand",
    "Price Range",
  ];

  // Map API products to display format, fallback to empty array
  const allProducts = apiProducts.map((p) => ({
    id: p._id,
    name: p.itemName,
    description: p.description || `${p.category} - ${p.brand}`,
    price: p.sellPriceAfterGst || p.sellPrice || 0,
    size: p.unitSize || "-",
    category: p.category,
    stockType: p.stockType,
    stockStatus: p.stockStatus,
    brand: p.brand,
    // Keep raw data for popup details
    ...p,
  }));

  // Filter states
  const [filters, setFilters] = useState({
    category: "all",
    stocktype: "all",
    stockstatus: "all",
    brand: "all",
    pricerange: "all",
  });

  // Search states - separate for category and product
  const [categorySearchQuery, setCategorySearchQuery] = useState("");
  const [productSearchQuery, setProductSearchQuery] = useState("");

  // Pagination state for 3 rows of 5 products per page (15 per page)
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch all products from API (large limit for client-side filtering/pagination)
  useEffect(() => {
    dispatch(fetchProducts({ page: 1, limit: 200 }));
  }, [dispatch]);

  // State for product details popup
  const [isProductPopupOpen, setIsProductPopupOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("Small");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const user = useSelector((state) => state.auth.user);
  const userCartKey = user?.email ? `cart_${user.email}` : "cart_guest";
  const editCartItemIndex = useMemo(() => {
    const idx = sessionStorage.getItem("editCartItemIndex");
    if (idx !== null && idx !== undefined && !isNaN(Number(idx))) {
      return Number(idx);
    }
    return null;
  }, []);

  // Function to handle product card click
  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsProductPopupOpen(true);
    setQuantity(1);
    setSelectedSize("Small");
    setSelectedColor("");
  };

  // Function to close popup
  const handleClosePopup = () => {
    setIsProductPopupOpen(false);
    setSelectedProduct(null);
  };

  // Filter products based on selected filters and product search query
  const filteredProducts = allProducts.filter((prod) => {
    // Product search filter
    if (
      productSearchQuery &&
      !prod.name.toLowerCase().includes(productSearchQuery.toLowerCase()) &&
      !prod.description.toLowerCase().includes(productSearchQuery.toLowerCase())
    ) {
      return false;
    }

    // Category filter
    if (
      filters.category &&
      filters.category !== "all" &&
      prod.category !== filters.category
    )
      return false;
    if (
      filters.stocktype &&
      filters.stocktype !== "all" &&
      prod.stockType !== filters.stocktype
    )
      return false;
    if (
      filters.stockstatus &&
      filters.stockstatus !== "all" &&
      prod.stockStatus !== filters.stockstatus
    )
      return false;
    if (
      filters.brand &&
      filters.brand !== "all" &&
      prod.brand !== filters.brand
    )
      return false;
    if (filters.pricerange && filters.pricerange !== "all") {
      const [min, max] = filters.pricerange.split("-").map(Number);
      if (prod.price < min || prod.price > max) return false;
    }
    return true;
  });

  const productsPerRow = 5;
  const rowsPerPage = 3;
  const productsPerPage = productsPerRow * rowsPerPage; // 15
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage,
  );

  // Split paginatedProducts into rows
  const productRows = [];
  for (let i = 0; i < paginatedProducts.length; i += productsPerRow) {
    productRows.push(paginatedProducts.slice(i, i + productsPerRow));
  }

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({ ...prev, [filterName]: value }));
    setCurrentPage(1); // Reset to first page when filter changes
  };

  // Filter categories based on category search query
  const filteredCategories = categories.filter((category) =>
    category.toLowerCase().includes(categorySearchQuery.toLowerCase()),
  );

  const handleClearFilters = () => {
    setFilters({
      category: "all",
      stocktype: "all",
      stockstatus: "all",
      brand: "all",
      pricerange: "all",
    });
    setCategorySearchQuery("");
    setProductSearchQuery("");
    setCurrentPage(1);
  };

  const handleCategoryClick = (category) => {
    setFilters((prev) => ({ ...prev, category: category }));
    setCurrentPage(1);
  };

  const handlePrev = () => {
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));
  };
  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));
  };

  const handlePageClick = (page) => {
    setCurrentPage(page);
  };

  // Filter options
  const filterOptions = {
    Category: categories,
    "Stock Type": ["In Stock", "Pre-Order", "Back Order"],
    "Stock Status": ["Available", "Low Stock", "Out of Stock"],
    Brand: ["Brand A", "Brand B", "Brand C", "Brand D"],
    "Price Range": [
      { label: "$0 - $200", value: "0-200" },
      { label: "$200 - $400", value: "200-400" },
      { label: "$400 - $600", value: "400-600" },
      { label: "$600+", value: "600-999999" },
    ],
  };

  return (
    <div id="all-products" className="w-full bg-background">
      <Navbar />

      <div
        id="all-products-content"
        className="w-full flex flex-col items-start gap-3 md:gap-4 lg:gap-5 mt-1 md:mt-2 lg:mt-3 lg:px-6 md:px-5 px-2"
      >
        <div
          id="content-header"
          className="flex flex-col items-start gap-2 md:gap-3 self-stretch p-2 md:p-3 rounded-2xl bg-foreground"
        >
          <p className="text-text font-['Urbanist'] font-bold lg:text-2xl md:text-xl text-lg">
            Categories
          </p>
          <div className="flex items-start gap-3 md:gap-4 lg:gap-5 self-stretch w-full">
            <div className="flex flex-col items-start gap-2.5 flex-1 rounded-lg bg-background">
              <div className="relative flex items-center gap-3 self-stretch">
                <img
                  src={search}
                  alt="Search Icon"
                  className="w-3 h-3 md:w-4 md:h-4 absolute left-2 md:left-3 top-1/2 -translate-y-1/2"
                />
                <input
                  type="text"
                  placeholder="Search Categories"
                  value={categorySearchQuery}
                  onChange={(e) => {
                    setCategorySearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="flex pl-8 md:pl-10 pr-3 md:pr-4 p-1.5 md:p-2 items-center w-full rounded-md focus:outline-primary font-['Urbanist'] lg:text-base md:text-sm text-xs text-secondary font-normal"
                />
              </div>
            </div>
          </div>

          <div
            className="flex p-1 items-center gap-2 md:gap-3 self-stretch overflow-x-auto"
            style={{
              maxWidth: "100%",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {filteredCategories.map((category) => (
              <div
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`flex flex-col items-start rounded-lg md:rounded-2xl cursor-pointer transition-all ${
                  filters.category === category
                    ? "bg-foreground border border-primary shadow-md"
                    : "bg-background hover:bg-foreground"
                } shrink-0`}
                style={{ maxWidth: "140px", minWidth: "120px" }}
              >
                <img
                  src={product}
                  alt="Product Image"
                  className="w-full h-16 md:h-20 lg:h-23 object-cover"
                />
                <div className="flex flex-col py-2 md:py-3 items-start gap-2 md:gap-3 self-stretch px-1">
                  <p className="self-stretch text-text text-center font-['Urbanist'] font-bold lg:text-base md:text-sm text-xs">
                    {category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          id="content-details"
          className="flex flex-col items-start gap-2 md:gap-3 self-stretch"
        >
          <FilterBar
            searchQuery={productSearchQuery}
            onSearchChange={(val) => {
              setProductSearchQuery(val);
              setCurrentPage(1);
            }}
            searchPlaceholder="Search Products"
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            filterLabels={transactions}
            filterOptions={filterOptions}
            bgColor="bg-foreground"
            searchBg="bg-background"
            selectBgLg="bg-background"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-3 w-full">
          {paginatedProducts.map((prod) => (
            <div
              key={prod.id}
              className="flex flex-col rounded-xl md:rounded-2xl border border-transparent hover:border-primary bg-foreground cursor-pointer hover:shadow-lg transition-all"
              onClick={() => handleProductClick(prod)}
            >
              <div className="w-full h-32 md:h-40 lg:h-50 rounded-t-xl md:rounded-t-2xl overflow-hidden bg-gray-100">
                <img
                  src={prod.image || product}
                  alt={prod.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col flex-1 p-1.5 md:p-2">
                <h1 className="text-text font-['Urbanist'] font-bold lg:text-lg md:text-base text-sm truncate">
                  {prod.name}
                </h1>
                <p className="text-text font-['Urbanist'] font-normal lg:text-base md:text-sm text-xs line-clamp-1">
                  {prod.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-1">
                  <p className="text-primary font-['Urbanist'] font-bold lg:text-xl md:text-lg text-base">
                    ${prod.price}
                  </p>
                  <p className="text-text font-['Urbanist'] font-normal lg:text-base md:text-sm text-xs">
                    {prod.size}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          id="content-footer"
          className="flex flex-col items-center gap-2.5 self-stretch mb-6 md:mb-10"
        >
          <div className="flex items-center justify-center self-stretch">
            <div className="flex p-2 md:p-3 items-center gap-2 md:gap-4 lg:gap-8 rounded-md bg-foreground">
              <button
                className="flex px-1.5 md:px-2 py-0.5 md:py-1 items-center gap-0.5 md:gap-1 rounded-sm disabled:opacity-50"
                onClick={handlePrev}
                disabled={currentPage === 1}
              >
                <img src={arrowleft} className="w-2 h-2 md:w-3 md:h-3" />
                <span className="text-secondary text-right font-['Urbanist'] font-normal lg:text-sm md:text-xs text-[10px]">
                  Previous
                </span>
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  className={`w-5 h-5 md:w-6 md:h-6 rounded-sm text-center font-['Inter'] font-normal lg:text-sm md:text-xs text-[10px] ${
                    currentPage === i + 1
                      ? "bg-primary text-foreground"
                      : "bg-background text-secondary"
                  }`}
                  onClick={() => handlePageClick(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="flex flex-row px-1.5 md:px-2 py-0.5 md:py-1 items-center gap-0.5 md:gap-1 rounded-sm bg-background disabled:opacity-50"
                onClick={handleNext}
                disabled={currentPage === totalPages}
              >
                <p className="text-text text-center font-['Urbanist'] font-normal lg:text-sm md:text-xs text-[10px]">
                  Next
                </p>
                <img src={arrowright} className="w-2 h-2 md:w-3 md:h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Popup */}
      {isProductPopupOpen && selectedProduct && (
        <div
          className="fixed inset-0 flex items-center justify-center p-2 sm:p-4 bg-text/50"
          onClick={handleClosePopup}
        >
          <div
            className="w-full max-w-[95vw] sm:max-w-[90vw] md:max-w-4xl lg:max-w-5xl bg-white rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button - Fixed at top right of popup */}
            <button
              className="absolute top-2 right-2 md:top-3 md:right-3 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 z-20 transition-colors"
              onClick={handleClosePopup}
            >
              <span className="text-2xl md:text-3xl text-gray-600 leading-none">
                &times;
              </span>
            </button>
            <div className="flex flex-col md:flex-row max-h-[90vh] overflow-y-auto">
              {/* Left side - Product Images */}
              <div className="w-full md:w-1/2 p-4 md:p-5 lg:p-6 border-b md:border-b-0 md:border-r border-gray-200">
                <div className="relative">
                  {/* Main Product Image */}
                  <div className="mb-3 md:mb-4">
                    <img
                      src={selectedProduct.image || product}
                      alt={selectedProduct.name}
                      className="w-full h-48 sm:h-56 md:h-80 lg:h-96 object-cover rounded-lg"
                    />
                  </div>

                  {/* Thumbnail Images - Scrollable */}
                  <div className="flex gap-2 md:gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
                      <div
                        key={index}
                        className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 border-2 border-gray-300 rounded-lg overflow-hidden cursor-pointer hover:border-primary transition-colors"
                      >
                        <img
                          src={selectedProduct.image || product}
                          alt={`Thumbnail ${index}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right side - Product Details */}
              <div className="w-full md:w-1/2 p-4 md:p-5 lg:p-6 flex flex-col relative">
                {/* Product Name */}
                <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold font-['Urbanist'] text-text mb-2 md:mb-3 pr-10 md:pr-12">
                  {selectedProduct.name}
                </h2>

                {/* Rating and Stock */}
                <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3 md:mb-4">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 fill-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                    <span className="text-xs sm:text-sm md:text-base text-gray-600 ml-1">
                      5.00 Rating
                    </span>
                  </div>
                  <div className="px-2 py-1 md:px-3 md:py-1.5 bg-green-100 text-green-600 text-xs md:text-sm font-semibold rounded">
                    <img
                      src={tik}
                      alt="In Stock"
                      className="inline-block w-4 h-4 md:w-5 md:h-5 mr-1"
                    />
                    In Stock
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm md:text-base text-gray-600 font-['Urbanist'] mb-3 md:mb-4 line-clamp-3">
                  {selectedProduct.description} Lorem ipsum dolor sit amet
                  consectetur adipiscing elit. Morbi hendrerit elit turpis, a
                  porttitor tellus sollicitudin at.
                </p>

                {/* Quantity and Price */}
                <div className="flex flex-row items-end justify-between gap-3 md:gap-4 mb-3 md:mb-4">
                  <div className="flex flex-col">
                    <span className="text-sm md:text-base lg:text-lg font-bold text-text font-['Urbanist'] mb-1 md:mb-2">
                      Quantity
                    </span>
                    <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                      <button
                        className="px-2 sm:px-3 md:px-4 py-1 md:py-1.5 text-base md:text-lg font-semibold hover:bg-gray-100 transition-colors"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        -
                      </button>
                      <span className="px-3 sm:px-4 md:px-5 py-1 md:py-1.5 border-x border-gray-300 font-['Urbanist'] min-w-10 md:min-w-12.5 text-center text-sm md:text-base">
                        {quantity}
                      </span>
                      <button
                        className="px-2 sm:px-3 md:px-4 py-1 md:py-1.5 text-base md:text-lg font-semibold hover:bg-gray-100 transition-colors"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-text font-['Urbanist']">
                      ${selectedProduct.price * quantity}
                    </div>
                  </div>
                </div>

                {/* Product Details */}
                <div className="mb-3 md:mb-4">
                  <h3 className="text-xs sm:text-sm md:text-base font-semibold text-text font-['Urbanist'] mb-2">
                    Product Details
                  </h3>
                  <div className="space-y-1.5 md:space-y-2">
                    <div className="flex justify-between text-xs sm:text-sm md:text-base">
                      <span className="text-gray-600">Size</span>
                      <span className="text-text font-medium">
                        Small, Medium, Large
                      </span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm md:text-base">
                      <span className="text-gray-600">Weight</span>
                      <span className="text-text font-medium">
                        White, Black, Gray
                      </span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm md:text-base">
                      <span className="text-gray-600">Brand</span>
                      <span className="text-text font-medium">
                        {selectedProduct.brand}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Select Size */}
                <div className="mb-3 md:mb-4">
                  <h3 className="text-xs sm:text-sm md:text-base font-semibold text-text font-['Urbanist'] mb-2">
                    Select Size
                  </h3>
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {["Small", "Medium", "Large"].map((size) => (
                      <button
                        key={size}
                        className={`px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 text-xs sm:text-sm md:text-base font-['Urbanist'] rounded-lg border-2 transition-colors ${
                          selectedSize === size
                            ? "border-primary bg-primary text-white"
                            : "border-gray-300 bg-white text-text hover:border-primary"
                        }`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Choose Color */}
                <div className="mb-4 md:mb-6">
                  <h3 className="text-xs sm:text-sm md:text-base font-semibold text-text font-['Urbanist'] mb-2">
                    Choose Color
                  </h3>
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {[
                      { name: "Gray", color: "#9CA3AF" },
                      { name: "Red", color: "#EF4444" },
                      { name: "Blue", color: "#3B82F6" },
                      { name: "Green", color: "#10B981" },
                    ].map((colorOption) => (
                      <button
                        key={colorOption.name}
                        className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg border-2 transition-all ${
                          selectedColor === colorOption.name
                            ? "border-primary scale-110"
                            : "border-gray-300 hover:border-primary"
                        }`}
                        style={{ backgroundColor: colorOption.color }}
                        onClick={() => setSelectedColor(colorOption.name)}
                      />
                    ))}
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  className="w-full py-2 bg-primary text-white font-['Urbanist'] font-semibold text-sm sm:text-base md:text-lg rounded-lg hover:bg-primary/90 transition-colors"
                  onClick={() => {
                    const cartItem = {
                      id: Date.now(), // Unique ID for each cart item
                      productId: selectedProduct.id,
                      name: selectedProduct.name,
                      description: selectedProduct.description,
                      price: selectedProduct.price,
                      qty: quantity,
                      size: selectedSize,
                      color: selectedColor,
                      image: selectedProduct.image || product,
                    };
                    // Get existing cart for this user
                    const existingCart = JSON.parse(
                      sessionStorage.getItem(userCartKey) || "[]",
                    );
                    if (
                      editCartItemIndex !== null &&
                      !isNaN(editCartItemIndex) &&
                      editCartItemIndex >= 0 &&
                      editCartItemIndex < existingCart.length
                    ) {
                      // Replace the product at the index
                      cartItem.id = existingCart[editCartItemIndex].id; // preserve id for consistency
                      existingCart[editCartItemIndex] = cartItem;
                      sessionStorage.removeItem("editCartItemIndex");
                    } else {
                      // Add new item
                      existingCart.push(cartItem);
                    }
                    sessionStorage.setItem(
                      userCartKey,
                      JSON.stringify(existingCart),
                    );
                    handleClosePopup();
                  }}
                >
                  {editCartItemIndex !== null &&
                  !isNaN(editCartItemIndex) &&
                  editCartItemIndex >= 0
                    ? "Replace Product"
                    : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllProducts;
