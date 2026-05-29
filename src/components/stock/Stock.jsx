import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  addProduct,
  editProduct,
  removeProduct,
  clearProductMessages,
} from "../../redux/slices/productSlice";
import plus from "/images/stock/plus.svg";
import FilterBar from "../common/FilterBar";
import arrowleft from "/images/all-products/arrowleft.svg";
import arrowright from "/images/all-products/arrowright.svg";
import eye from "/images/stock/eye.svg";
import dotscircle from "/images/stock/dotscircle.svg";
import externallink from "/images/stock/externallink.svg";
import edit from "/images/stock/edit.svg";
import trash from "/images/stock/trash.svg";
import x from "/images/stock/x.svg";
import danger from "/images/stock/danger.svg";
import upload from "/images/stock/upload.svg";
import Navbar from "../navbar/Navbar";
import TableField from "../common/TableField";

const Stock = () => {
  const dispatch = useDispatch();
  const { items: products, loading, pagination, error, successMessage } = useSelector((state) => state.products);

  const categories = [
    "Grocery",
    "Bakery",
    "Dairy",
    "Produce",
    "Frozen Foods",
    "Snacks",
    "Electronics",
    "Clothing",
  ];

  const transactions = [
    "Category",
    "Stock Type",
    "Stock Status",
    "Brand",
    "Price Range",
  ];

  // Filter states
  const [filters, setFilters] = useState({
    category: "all",
    stocktype: "all",
    stockstatus: "all",
    brand: "all",
    pricerange: "all",
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);

  // Search state
  const [searchQuery, setSearchQuery] = useState("");

  // Popup state
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Add Stock popup state
  const [isAddStockOpen, setIsAddStockOpen] = useState(false);

  // Edit Stock popup state
  const [isEditStockOpen, setIsEditStockOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);

  // Action menu state
  const [openActionMenu, setOpenActionMenu] = useState(null);
  const [actionMenuPos, setActionMenuPos] = useState({ top: 0, left: 0 });

  // Delete confirmation popup state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // Mobile product view popup state (only for small devices)
  const [showMobileProductView, setShowMobileProductView] = useState(false);
  const [mobileSelectedProduct, setMobileSelectedProduct] = useState(null);

  // Add Stock form state
  const emptyForm = {
    category: "",
    brand: "",
    itemName: "",
    skuCode: "",
    supplier: "",
    barcode: "",
    warranty: "N/A",
    description: "",
    unitOfMeasure: "",
    unitCount: "",
    unitSize: "",
    purchasePrice: "",
    lastCost: "",
    buyGst: "",
    buyPriceAfterGst: "",
    sellPrice: "",
    lastSellPrice: "",
    sellGst: "",
    sellPriceAfterGst: "",
    stockCount: "",
    minimumStock: "",
    lowStock: "",
    stockType: "In Stock",
  };
  const [addForm, setAddForm] = useState({ ...emptyForm });
  const [editForm, setEditForm] = useState({ ...emptyForm });

  // Image upload state
  const [addImagePreview, setAddImagePreview] = useState(null);
  const [editImagePreview, setEditImagePreview] = useState(null);
  const addImageRef = useRef(null);
  const editImageRef = useRef(null);

  // Handle image file selection for Add form
  const handleAddImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAddImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // Handle image file selection for Edit form
  const handleEditImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setEditImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // Fetch products on mount and when pagination/filters change
  useEffect(() => {
    dispatch(
      fetchProducts({
        page: currentPage,
        limit: 10,
        category: filters.category !== "all" ? filters.category : undefined,
        brand: filters.brand !== "all" ? filters.brand : undefined,
        stockType: filters.stocktype !== "all" ? filters.stocktype : undefined,
        stockStatus: filters.stockstatus !== "all" ? filters.stockstatus : undefined,
        search: searchQuery || undefined,
        ...(filters.pricerange !== "all" && filters.pricerange
          ? {
              minPrice: filters.pricerange.split("-")[0],
              maxPrice: filters.pricerange.split("-")[1],
            }
          : {}),
      })
    );
  }, [dispatch, currentPage, filters, searchQuery]);

  // Clear messages after 3 seconds
  useEffect(() => {
    if (successMessage || error) {
      const timer = setTimeout(() => {
        dispatch(clearProductMessages());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, error, dispatch]);

  // Helper: update add form field
  const handleAddFormChange = (field, value) => {
    setAddForm((prev) => {
      const updated = { ...prev, [field]: value };
      // Auto-calculate GST prices
      if (field === "purchasePrice" || field === "buyGst") {
        const price = field === "purchasePrice" ? Number(value) : Number(updated.purchasePrice);
        const gst = field === "buyGst" ? Number(value) : Number(updated.buyGst);
        if (price && gst) updated.buyPriceAfterGst = (price * (1 + gst / 100)).toFixed(2);
      }
      if (field === "sellPrice" || field === "sellGst") {
        const price = field === "sellPrice" ? Number(value) : Number(updated.sellPrice);
        const gst = field === "sellGst" ? Number(value) : Number(updated.sellGst);
        if (price && gst) updated.sellPriceAfterGst = (price * (1 + gst / 100)).toFixed(2);
      }
      return updated;
    });
  };

  // Helper: update edit form field
  const handleEditFormChange = (field, value) => {
    setEditForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === "purchasePrice" || field === "buyGst") {
        const price = field === "purchasePrice" ? Number(value) : Number(updated.purchasePrice);
        const gst = field === "buyGst" ? Number(value) : Number(updated.buyGst);
        if (price && gst) updated.buyPriceAfterGst = (price * (1 + gst / 100)).toFixed(2);
      }
      if (field === "sellPrice" || field === "sellGst") {
        const price = field === "sellPrice" ? Number(value) : Number(updated.sellPrice);
        const gst = field === "sellGst" ? Number(value) : Number(updated.sellGst);
        if (price && gst) updated.sellPriceAfterGst = (price * (1 + gst / 100)).toFixed(2);
      }
      return updated;
    });
  };

  // Handle add form submit
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...addForm,
      purchasePrice: Number(addForm.purchasePrice) || 0,
      lastCost: Number(addForm.lastCost) || 0,
      buyGst: Number(addForm.buyGst) || 0,
      buyPriceAfterGst: Number(addForm.buyPriceAfterGst) || 0,
      sellPrice: Number(addForm.sellPrice) || 0,
      lastSellPrice: Number(addForm.lastSellPrice) || 0,
      sellGst: Number(addForm.sellGst) || 0,
      sellPriceAfterGst: Number(addForm.sellPriceAfterGst) || 0,
      stockCount: Number(addForm.stockCount) || 0,
      minimumStock: Number(addForm.minimumStock) || 0,
      lowStock: Number(addForm.lowStock) || 0,
      unitCount: Number(addForm.unitCount) || 0,
      image: addImagePreview || "",
    };
    const result = await dispatch(addProduct(payload));
    if (!result.error) {
      setIsAddStockOpen(false);
      setAddForm({ ...emptyForm });
      setAddImagePreview(null);
      dispatch(fetchProducts({ page: currentPage, limit: 10 }));
    }
  };

  // Handle edit form submit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...editForm,
      purchasePrice: Number(editForm.purchasePrice) || 0,
      lastCost: Number(editForm.lastCost) || 0,
      buyGst: Number(editForm.buyGst) || 0,
      buyPriceAfterGst: Number(editForm.buyPriceAfterGst) || 0,
      sellPrice: Number(editForm.sellPrice) || 0,
      lastSellPrice: Number(editForm.lastSellPrice) || 0,
      sellGst: Number(editForm.sellGst) || 0,
      sellPriceAfterGst: Number(editForm.sellPriceAfterGst) || 0,
      stockCount: Number(editForm.stockCount) || 0,
      minimumStock: Number(editForm.minimumStock) || 0,
      lowStock: Number(editForm.lowStock) || 0,
      unitCount: Number(editForm.unitCount) || 0,
      ...(editImagePreview ? { image: editImagePreview } : {}),
    };
    const result = await dispatch(editProduct({ id: productToEdit._id, productData: payload }));
    if (!result.error) {
      setIsEditStockOpen(false);
      setProductToEdit(null);
      setEditForm({ ...emptyForm });
      setEditImagePreview(null);
      dispatch(fetchProducts({ page: currentPage, limit: 10 }));
    }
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

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({ ...prev, [filterName]: value }));
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const handleClearFilters = () => {
    setFilters({
      category: "all",
      stocktype: "all",
      stockstatus: "all",
      brand: "all",
      pricerange: "all",
    });
    setCurrentPage(1);
  };

  // Pagination handlers
  const handlePrev = () => {
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));
  };

  const handlePageClick = (page) => {
    setCurrentPage(page);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedProduct(null);
  };

  const handleToggleActionMenu = (productNo, e) => {
    if (e) {
      e.stopPropagation();
      const rect = e.currentTarget.getBoundingClientRect();
      setActionMenuPos({ top: rect.bottom + 4, left: rect.left - 100 });
    }
    setOpenActionMenu(openActionMenu === productNo ? null : productNo);
  };

  const handleActionClick = (action, product) => {
    console.log(`${action} clicked for product:`, product);
    setOpenActionMenu(null);

    if (action === "Delete") {
      setProductToDelete(product);
      setShowDeleteConfirm(true);
    } else if (action === "Open") {
      handleViewProduct(product);
    } else if (action === "Edit") {
      setProductToEdit(product);
      setEditForm({
        category: product.category || "",
        brand: product.brand || "",
        itemName: product.itemName || product.name || "",
        skuCode: product.skuCode || product.sku || "",
        supplier: product.supplier || "",
        barcode: product.barcode || "",
        warranty: product.warranty || "N/A",
        description: product.description || "",
        unitOfMeasure: product.unitOfMeasure || "",
        unitCount: product.unitCount || "",
        unitSize: product.unitSize || product.size || "",
        purchasePrice: product.purchasePrice || "",
        lastCost: product.lastCost || "",
        buyGst: product.buyGst || "",
        buyPriceAfterGst: product.buyPriceAfterGst || "",
        sellPrice: product.sellPrice || "",
        lastSellPrice: product.lastSellPrice || "",
        sellGst: product.sellGst || "",
        sellPriceAfterGst: product.sellPriceAfterGst || "",
        stockCount: product.stockCount || "",
        minimumStock: product.minimumStock || "",
        lowStock: product.lowStock || "",
        stockType: product.stockType || "In Stock",
      });
      setEditImagePreview(product.image || null);
      setIsEditStockOpen(true);
    }
  };

  const handleConfirmDelete = async () => {
    if (productToDelete?._id) {
      await dispatch(removeProduct(productToDelete._id));
      dispatch(fetchProducts({ page: currentPage, limit: 10 }));
    }
    setShowDeleteConfirm(false);
    setProductToDelete(null);
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setProductToDelete(null);
  };

  const handleRowClick = (product, e) => {
    // Only for small devices - check if click is not on checkbox or action buttons
    if (
      window.innerWidth < 768 &&
      !e.target.closest('input[type="checkbox"]') &&
      !e.target.closest(".action-icons")
    ) {
      setMobileSelectedProduct(product);
      setShowMobileProductView(true);
    }
  };

  const handleCloseMobileProductView = () => {
    setShowMobileProductView(false);
    setMobileSelectedProduct(null);
  };

  // View product details
  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setIsPopupOpen(true);
  };

  // Toggle product active/inactive status
  const handleToggleStatus = async (product) => {
    if (product._id) {
      await dispatch(
        editProduct({
          id: product._id,
          productData: { isActive: !product.isActive },
        })
      );
      dispatch(fetchProducts({ page: currentPage, limit: 10 }));
    }
  };

  const tableColumns = [
    {
      key: "no",
      label: "No",
      sortable: true,
      width: "lg:w-16 md:w-14 w-12",
      render: (value) => (
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            className="w-4 h-4 md:w-5 md:h-5 cursor-pointer border-border accent-primary"
          />
          <span>{value}</span>
        </div>
      ),
    },
    {
      key: "name",
      label: "Product Name",
      sortable: true,
      width: "lg:w-56 md:w-48 w-40",
    },
    {
      key: "sku",
      label: "SKU ID",
      sortable: true,
      width: "lg:w-32 md:w-28 w-24",
    },
    {
      key: "category",
      label: "Category",
      sortable: true,
      width: "lg:w-32 md:w-28 w-24",
    },
    {
      key: "stockCount",
      label: "Stock Count",
      sortable: true,
      width: "lg:w-28 md:w-24 w-20",
      hideOnMobile: true,
    },
    {
      key: "brand",
      label: "Brand",
      sortable: true,
      width: "lg:w-28 md:w-24 w-20",
      hideOnMobile: true,
    },
    {
      key: "size",
      label: "Size",
      sortable: true,
      width: "lg:w-24 md:w-20 w-16",
      hideOnMobile: true,
    },
    {
      key: "sellprice",
      label: "Sell Price",
      sortable: true,
      width: "lg:w-28 md:w-24 w-20",
      hideOnMobile: true,
    },
    {
      key: "minsellprice",
      label: "Min.sell Price",
      sortable: true,
      width: "lg:w-32 md:w-28 w-24",
      hideOnMobile: true,
    },
    {
      key: "stock",
      label: "Stock",
      sortable: true,
      width: "lg:w-24 md:w-20 w-16",
      hideOnMobile: true,
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      width: "lg:w-24 md:w-20 w-16",
      hideOnMobile: true,
      render: (value, row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleToggleStatus(row);
          }}
          className={`relative inline-flex h-5 w-9 md:h-6 md:w-11 items-center rounded-full transition-colors duration-200 cursor-pointer ${
            row.isActive !== false ? "bg-primary" : "bg-gray-300"
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 md:h-4 md:w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
              row.isActive !== false ? "translate-x-4 md:translate-x-5.5" : "translate-x-0.5"
            }`}
          />
        </button>
      ),
    },
  ];

  // Map products from Redux store to table format
  const tableData = products.map((prod, index) => ({
    ...prod,
    no: ((currentPage - 1) * 10) + index + 1,
    name: prod.itemName,
    sku: prod.skuCode,
    size: prod.unitSize || "-",
    sellprice: `$${prod.sellPriceAfterGst || prod.sellPrice || 0}`,
    minsellprice: `$${prod.sellPrice || 0}`,
    stock: prod.stockType,
    status: prod.stockStatus,
  }));

  // Pagination logic (server-side)
  const totalPages = pagination.totalPages || 1;

  return (
    <div id="all-products" className="w-full bg-background">
      <Navbar />
      <div className="w-full flex flex-col items-start gap-3 md:gap-4 mt-1 md:mt-2 lg:mt-3 lg:px-6 md:px-5 px-2">
        <div
          id="stock-container"
          className="flex p-2 md:p-3 flex-col items-start gap-3 md:gap-4 lg:gap-5 self-stretch rounded-xl md:rounded-2xl bg-foreground"
        >
          <div className="flex items-center justify-between self-stretch">
            <p className="text-text font-['Urbanist'] font-bold lg:text-2xl md:text-xl text-lg">
              Product
            </p>
            <button
              onClick={() => setIsAddStockOpen(true)}
              className="flex items-center content-center gap-1.5 md:gap-2.5 px-2 md:px-3 lg:px-4 py-1.5 md:py-2 rounded-lg bg-primary cursor-pointer"
            >
              <img
                src={plus}
                alt="Plus Icon"
                className="w-5 h-5 md:w-6 md:h-6"
              />
              <span className="text-foreground text-center font-['Urbanist'] font-semibold lg:text-base md:text-sm text-xs">
                New Product
              </span>
            </button>
          </div>

          <div
            id="stock-list"
            className="flex flex-col items-start gap-2 md:gap-3 self-stretch"
          >
            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              searchPlaceholder="Search Products"
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              filterLabels={transactions}
              filterOptions={filterOptions}
            />
          </div>

          <TableField
            columns={tableColumns}
            data={tableData}
            onRowClick={handleRowClick}
            showMobileView={showMobileProductView}
            minWidth="1500px"
            renderActions={(row) => (
              <>
                <div className="flex px-2 md:px-3 py-1 gap-1 content-end items-start flex-1 self-stretch action-icons">
                  <img
                    src={eye}
                    alt="View"
                    className="w-5 h-5 md:w-6 md:h-6 cursor-pointer"
                    onClick={() => handleViewProduct(row)}
                  />
                  <img
                    src={dotscircle}
                    alt="Actions"
                    className="w-5 h-5 md:w-6 md:h-6 cursor-pointer"
                    onClick={(e) => handleToggleActionMenu(row.no, e)}
                  />
                </div>
                {openActionMenu === row.no && (
                  <>
                    <div className="fixed inset-0 z-99" onClick={() => setOpenActionMenu(null)} />
                    <div className="fixed z-100" style={{ top: actionMenuPos.top, left: actionMenuPos.left }}>
                    <div className="w-36 py-3 bg-white rounded-2xl shadow-[0px_1px_3px_0px_rgba(166,175,195,0.40)] inline-flex flex-col justify-start items-start gap-2">
                      <div className="self-stretch flex flex-col justify-start items-start">
                        <div
                          className="self-stretch px-4 py-2 bg-slate-100 inline-flex justify-start items-center gap-2.5 overflow-hidden cursor-pointer hover:bg-slate-200"
                          onClick={() => handleActionClick("Open", row)}
                        >
                          <div className="w-4 h-4 relative">
                            <img
                              src={externallink}
                              className="w-4 h-4"
                              alt="External Link Icon"
                            />
                          </div>
                          <div className="flex-1 justify-start text-cyan-400 text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                            Open
                          </div>
                        </div>
                        <div
                          className="self-stretch px-4 py-2 bg-white inline-flex justify-start items-center gap-2.5 overflow-hidden cursor-pointer hover:bg-slate-100"
                          onClick={() => handleActionClick("Edit", row)}
                        >
                          <div className="w-4 h-4 relative">
                            <img
                              src={edit}
                              className="w-4 h-4"
                              alt="Edit Icon"
                            />
                          </div>
                          <div className="flex-1 justify-start text-black text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                            Edit
                          </div>
                        </div>
                        <div
                          className="self-stretch px-4 py-2 bg-white inline-flex justify-start items-center gap-2.5 overflow-hidden cursor-pointer hover:bg-slate-100"
                          onClick={() => handleActionClick("Delete", row)}
                        >
                          <div className="w-4 h-4 relative">
                            <img
                              src={trash}
                              className="w-4 h-4"
                              alt="Trash Icon"
                            />
                          </div>
                          <div className="flex-1 justify-start text-black text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                            Delete
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  </>
                )}
              </>
            )}
          />
        </div>
      </div>

      <div
        id="content-footer"
        className="flex flex-col items-center gap-2.5 self-stretch mb-10"
      >
        <div className="flex items-center justify-center self-stretch">
          <div className="flex p-3 items-center gap-8 rounded-md bg-foreground">
            <button
              className="flex px-2 py-1 items-center gap-1 rounded-sm disabled:opacity-50"
              onClick={handlePrev}
              disabled={currentPage === 1}
            >
              <img src={arrowleft} className="w-3 h-3" />
              <span className="text-secondary text-right font-['Urbanist'] font-normal lg:text-sm">
                Previous
              </span>
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                className={`w-6 h-6 rounded-sm text-center font-['Inter'] font-normal text-sm ${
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
              className="w-15 h-7.5 flex flex-row px-2 py-1 items-center gap-1 rounded-sm bg-background disabled:opacity-50"
              onClick={handleNext}
              disabled={currentPage === totalPages}
            >
              <p className="text-text text-center font-['Urbanist'] font-normal text-sm">
                Next
              </p>
              <img src={arrowright} className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Add New Stock Popup */}
      {isAddStockOpen && (
        <div
          className="fixed inset-0 bg-text/50 bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50 lg:px-4 md:px-2 px-1"
          onClick={() => setIsAddStockOpen(false)}
        >
          <div
            className="w-350 max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-5 pt-5 pb-2">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold font-['Urbanist']">
                  Add New Stock
                </h2>
                <button
                  className="text-2xl font-bold cursor-pointer"
                  onClick={() => setIsAddStockOpen(false)}
                >
                  &times;
                </button>
              </div>
            </div>
            <form className="flex flex-col gap-4 p-3 mx-5 mb-5 bg-foreground" onSubmit={handleAddSubmit}>
              {/* Item Details Section */}
              <div>
                <h3 className="text-lg font-bold mb-2">Item Details Section</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                  <div className="flex flex-col gap-2 col-span-2">
                    <div className="grid lg:grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Category
                        </label>
                        <select
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          value={addForm.category}
                          onChange={(e) => handleAddFormChange("category", e.target.value)}
                          required
                        >
                          <option value="" className="" disabled>
                            Category
                          </option>
                          <option>Grocery</option>
                          <option>Bakery</option>
                          <option>Dairy</option>
                          <option>Produce</option>
                          <option>Frozen Foods</option>
                          <option>Snacks</option>
                          <option>Electronics</option>
                          <option>Clothing</option>
                          <option>Home Appliances</option>
                          <option>Books</option>
                          <option>Toys</option>
                          <option>Sports Equipment</option>
                          <option>Beauty Products</option>
                        </select>
                      </div>
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Brand
                        </label>
                        <input
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          placeholder="Brand"
                          value={addForm.brand}
                          onChange={(e) => handleAddFormChange("brand", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Item Name
                        </label>
                        <input
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          placeholder="Item Name"
                          value={addForm.itemName}
                          onChange={(e) => handleAddFormChange("itemName", e.target.value)}
                          required
                        />
                      </div>
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          SKU Code
                        </label>
                        <input
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          placeholder="SKU Code"
                          value={addForm.skuCode}
                          onChange={(e) => handleAddFormChange("skuCode", e.target.value)}
                          required
                        />
                      </div>
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Suppliers
                        </label>
                        <input
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          placeholder="Suppliers"
                          value={addForm.supplier}
                          onChange={(e) => handleAddFormChange("supplier", e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Barcode
                        </label>
                        <input
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          placeholder="Barcode"
                          value={addForm.barcode}
                          onChange={(e) => handleAddFormChange("barcode", e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Warranty
                        </label>
                        <select
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          value={addForm.warranty}
                          onChange={(e) => handleAddFormChange("warranty", e.target.value)}
                        >
                          <option value="N/A">N/A</option>
                          <option>6 Months</option>
                          <option>1 Year</option>
                          <option>2 Years</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex flex-col mt-4">
                      <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                        Description
                      </label>
                      <textarea
                        className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                        placeholder="Description"
                        rows={2}
                        value={addForm.description}
                        onChange={(e) => handleAddFormChange("description", e.target.value)}
                      />
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <input
                        type="checkbox"
                        id="descCheck"
                        className="accent-primary"
                      />
                      <label htmlFor="descCheck" className="text-sm">
                        Use item description on sales and purchases
                      </label>
                    </div>
                  </div>
                  {/* File Upload */}
                  <div className="flex flex-col items-center justify-center border-2 bg-background border-dashed border-primary rounded-xl p-6 min-h-45 lg:w-95">
                    <input
                      type="file"
                      ref={addImageRef}
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={handleAddImageChange}
                    />
                    {addImagePreview ? (
                      <div className="flex flex-col items-center gap-2 w-full">
                        <img
                          src={addImagePreview}
                          alt="Preview"
                          className="w-full max-h-40 object-contain rounded-lg"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            className="px-3 py-1 text-sm font-semibold font-['Urbanist'] border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
                            onClick={() => addImageRef.current?.click()}
                          >
                            Change
                          </button>
                          <button
                            type="button"
                            className="px-3 py-1 text-sm font-semibold font-['Urbanist'] border border-red-400 text-red-400 rounded-lg hover:bg-red-400 hover:text-white transition"
                            onClick={() => setAddImagePreview(null)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <img
                          src={upload}
                          alt="Upload Icon"
                          className="w-12 h-12"
                        />
                        <span className="text-text text-base font-bold font-['Urbanist'] text-center">
                          Choose a file or drag & drop it here
                        </span>
                        <span className="text-base font-normal font-['Urbanist'] text-text text-center">
                          JPEG, PNG, and WebP formats.
                          <br />
                          (Max. File size: 25 MB)
                        </span>
                        <button
                          type="button"
                          className="mt-2 px-4 py-1 border text-base font-semibold font-['Urbanist'] border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
                          onClick={() => addImageRef.current?.click()}
                        >
                          Browse
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-2">Size Selection</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col">
                    <label className="mb-1 text-sm font-medium">
                      Unit Of Measure
                    </label>
                    <select
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      value={addForm.unitOfMeasure}
                      onChange={(e) => handleAddFormChange("unitOfMeasure", e.target.value)}
                    >
                      <option value="" disabled>
                        Unit Of Measure
                      </option>
                      <option>Kg</option>
                      <option>g</option>
                      <option>L</option>
                      <option>ml</option>
                      <option>pcs</option>
                    </select>
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Unit Count
                    </label>
                    <input
                      type="number"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Unit Count"
                      value={addForm.unitCount}
                      onChange={(e) => handleAddFormChange("unitCount", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Unit Size
                    </label>
                    <input
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Unit Size (e.g. 500g, 1L)"
                      value={addForm.unitSize}
                      onChange={(e) => handleAddFormChange("unitSize", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Price Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-2">Price Selection</h3>
                <div className="grid lg:grid-cols-4 gap-4">
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Purchase Price
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Purchase Price"
                      value={addForm.purchasePrice}
                      onChange={(e) => handleAddFormChange("purchasePrice", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Last Cost
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Last Cost"
                      value={addForm.lastCost}
                      onChange={(e) => handleAddFormChange("lastCost", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Buy GST (%)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Buy GST %"
                      value={addForm.buyGst}
                      onChange={(e) => handleAddFormChange("buyGst", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Buy Price After GST
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal bg-gray-100"
                      placeholder="Auto-calculated"
                      value={addForm.buyPriceAfterGst}
                      readOnly
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Sell Price
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Sell Price"
                      value={addForm.sellPrice}
                      onChange={(e) => handleAddFormChange("sellPrice", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Last Sell Price
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Last Sell Price"
                      value={addForm.lastSellPrice}
                      onChange={(e) => handleAddFormChange("lastSellPrice", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Sell GST (%)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Sell GST %"
                      value={addForm.sellGst}
                      onChange={(e) => handleAddFormChange("sellGst", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Sell Price After GST
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal bg-gray-100"
                      placeholder="Auto-calculated"
                      value={addForm.sellPriceAfterGst}
                      readOnly
                    />
                  </div>
                </div>
              </div>

              {/* Stock Count */}
              <div>
                <h3 className="text-lg font-semibold mb-2">Stock Count</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Add Stock
                    </label>
                    <input
                      type="number"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Add Stock"
                      value={addForm.stockCount}
                      onChange={(e) => handleAddFormChange("stockCount", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Set Minimum Stock
                    </label>
                    <input
                      type="number"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Set Minimum Stock"
                      value={addForm.minimumStock}
                      onChange={(e) => handleAddFormChange("minimumStock", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-medium">
                      Set Low Stock
                    </label>
                    <input
                      type="number"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Set Low Stock"
                      value={addForm.lowStock}
                      onChange={(e) => handleAddFormChange("lowStock", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  className="font-['Urbanist'] text-base font-semibold px-6 py-2 border border-primary text-primary rounded hover:bg-primary hover:text-white transition"
                  onClick={() => { setIsAddStockOpen(false); setAddForm({ ...emptyForm }); setAddImagePreview(null); }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="font-['Urbanist'] text-base font-semibold px-6 py-2 bg-primary text-white rounded hover:bg-primary-dark transition disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Stock Popup */}
      {isEditStockOpen && productToEdit && (
        <div
          className="fixed inset-0 bg-text/50 bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setIsEditStockOpen(false)}
        >
          <div
            className="w-350 max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-5 pt-5 pb-2">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold font-['Urbanist']">
                  Update Stock Details
                </h2>
                <button
                  className="text-2xl font-bold cursor-pointer"
                  onClick={() => setIsEditStockOpen(false)}
                >
                  &times;
                </button>
              </div>
            </div>
            <form className="flex flex-col gap-4 p-3 mx-5 mb-5 bg-foreground" onSubmit={handleEditSubmit}>
              {/* Item Details Section */}
              <div>
                <h3 className="text-lg font-bold mb-2">Item Details Section</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                  <div className="flex flex-col gap-2 col-span-2">
                    <div className="grid lg:grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Category
                        </label>
                        <select
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          value={editForm.category}
                          onChange={(e) => handleEditFormChange("category", e.target.value)}
                          required
                        >
                          <option value="" className="" disabled>
                            Category
                          </option>
                          <option>Grocery</option>
                          <option>Bakery</option>
                          <option>Dairy</option>
                          <option>Produce</option>
                          <option>Frozen Foods</option>
                          <option>Snacks</option>
                          <option>Electronics</option>
                          <option>Clothing</option>
                          <option>Home Appliances</option>
                          <option>Books</option>
                          <option>Toys</option>
                          <option>Sports Equipment</option>
                          <option>Beauty Products</option>
                        </select>
                      </div>
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Brand
                        </label>
                        <input
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          placeholder="Brand"
                          value={editForm.brand}
                          onChange={(e) => handleEditFormChange("brand", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Item Name
                        </label>
                        <input
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          placeholder="Item Name"
                          value={editForm.itemName}
                          onChange={(e) => handleEditFormChange("itemName", e.target.value)}
                          required
                        />
                      </div>
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          SKU Code
                        </label>
                        <input
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          placeholder="SKU Code"
                          value={editForm.skuCode}
                          onChange={(e) => handleEditFormChange("skuCode", e.target.value)}
                          required
                        />
                      </div>
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Suppliers
                        </label>
                        <input
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          placeholder="Suppliers"
                          value={editForm.supplier}
                          onChange={(e) => handleEditFormChange("supplier", e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Barcode
                        </label>
                        <input
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          placeholder="Barcode"
                          value={editForm.barcode}
                          onChange={(e) => handleEditFormChange("barcode", e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col">
                        <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                          Warranty
                        </label>
                        <select
                          className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                          value={editForm.warranty}
                          onChange={(e) => handleEditFormChange("warranty", e.target.value)}
                        >
                          <option value="N/A">N/A</option>
                          <option>6 Months</option>
                          <option>1 Year</option>
                          <option>2 Years</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex flex-col mt-4">
                      <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                        Description
                      </label>
                      <textarea
                        className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                        placeholder="Description"
                        rows={2}
                        value={editForm.description}
                        onChange={(e) => handleEditFormChange("description", e.target.value)}
                      />
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <input
                        type="checkbox"
                        id="descCheckEdit"
                        className="accent-primary"
                      />
                      <label htmlFor="descCheckEdit" className="text-sm">
                        Use item description on sales and purchases
                      </label>
                    </div>
                  </div>
                  {/* File Upload */}
                  <div className="flex flex-col items-center justify-center border-2 border-dashed border-primary rounded-xl p-6 min-h-45 lg:w-105">
                    <input
                      type="file"
                      ref={editImageRef}
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={handleEditImageChange}
                    />
                    {editImagePreview ? (
                      <div className="flex flex-col items-center gap-2 w-full">
                        <img
                          src={editImagePreview}
                          alt="Preview"
                          className="w-full max-h-40 object-contain rounded-lg"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            className="px-3 py-1 text-sm font-semibold font-['Urbanist'] border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
                            onClick={() => editImageRef.current?.click()}
                          >
                            Change
                          </button>
                          <button
                            type="button"
                            className="px-3 py-1 text-sm font-semibold font-['Urbanist'] border border-red-400 text-red-400 rounded-lg hover:bg-red-400 hover:text-white transition"
                            onClick={() => setEditImagePreview(null)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <img
                          src={upload}
                          alt="Upload Icon"
                          className="w-12 h-12"
                        />
                        <span className="text-text text-base font-bold font-['Urbanist'] text-center">
                          Choose a file or drag & drop it here
                        </span>
                        <span className="text-base font-normal font-['Urbanist'] text-text text-center">
                          JPEG, PNG, and WebP formats.
                          <br />
                          (Max. File size: 25 MB)
                        </span>
                        <button
                          type="button"
                          className="mt-2 px-4 py-1 border border-primary text-primary rounded hover:bg-primary hover:text-white transition"
                          onClick={() => editImageRef.current?.click()}
                        >
                          Browse
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-2">Size Selection</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Unit Of Measure
                    </label>
                    <select
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      value={editForm.unitOfMeasure}
                      onChange={(e) => handleEditFormChange("unitOfMeasure", e.target.value)}
                    >
                      <option value="" disabled>
                        Unit Of Measure
                      </option>
                      <option>Kg</option>
                      <option>g</option>
                      <option>L</option>
                      <option>ml</option>
                      <option>pcs</option>
                    </select>
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Unit Count
                    </label>
                    <input
                      type="number"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Unit Count"
                      value={editForm.unitCount}
                      onChange={(e) => handleEditFormChange("unitCount", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Unit Size
                    </label>
                    <input
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Unit Size (e.g. 500g, 1L)"
                      value={editForm.unitSize}
                      onChange={(e) => handleEditFormChange("unitSize", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Price Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-2">Price Selection</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Purchase Price
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Purchase Price"
                      value={editForm.purchasePrice}
                      onChange={(e) => handleEditFormChange("purchasePrice", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Last Cost
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Last Cost"
                      value={editForm.lastCost}
                      onChange={(e) => handleEditFormChange("lastCost", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Buy GST (%)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Buy GST %"
                      value={editForm.buyGst}
                      onChange={(e) => handleEditFormChange("buyGst", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Buy Price After GST
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal bg-gray-100"
                      placeholder="Auto-calculated"
                      value={editForm.buyPriceAfterGst}
                      readOnly
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Sell Price
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Sell Price"
                      value={editForm.sellPrice}
                      onChange={(e) => handleEditFormChange("sellPrice", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Last Sell Price
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Last Sell Price"
                      value={editForm.lastSellPrice}
                      onChange={(e) => handleEditFormChange("lastSellPrice", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Sell GST (%)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Sell GST %"
                      value={editForm.sellGst}
                      onChange={(e) => handleEditFormChange("sellGst", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Sell Price After GST
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal bg-gray-100"
                      placeholder="Auto-calculated"
                      value={editForm.sellPriceAfterGst}
                      readOnly
                    />
                  </div>
                </div>
              </div>

              {/* Stock Count */}
              <div>
                <h3 className="text-lg font-semibold mb-2">Stock Count</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Add Stock
                    </label>
                    <input
                      type="number"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Add Stock"
                      value={editForm.stockCount}
                      onChange={(e) => handleEditFormChange("stockCount", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Set Minimum Stock
                    </label>
                    <input
                      type="number"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Set Minimum Stock"
                      value={editForm.minimumStock}
                      onChange={(e) => handleEditFormChange("minimumStock", e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-base font-semibold font-['Urbanist'] text-text">
                      Set Low Stock
                    </label>
                    <input
                      type="number"
                      className="border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-base font-normal"
                      placeholder="Set Low Stock"
                      value={editForm.lowStock}
                      onChange={(e) => handleEditFormChange("lowStock", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  className="font-['Urbanist'] text-base font-semibold px-6 py-2 border border-primary text-primary rounded hover:bg-primary hover:text-white transition"
                  onClick={() => { setIsEditStockOpen(false); setEditForm({ ...emptyForm }); setProductToEdit(null); setEditImagePreview(null); }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="font-['Urbanist'] text-base font-semibold px-6 py-2 bg-primary text-white rounded hover:bg-primary-dark transition disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Update"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Popup Modal */}
      {isPopupOpen && selectedProduct && (
        <div
          className="fixed inset-0 bg-text/50 bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={handleClosePopup}
        >
          <div
            className="w-96 p-2 bg-white rounded-2xl inline-flex flex-col justify-start items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="self-stretch inline-flex justify-between items-center">
              <div className="flex-1 justify-start text-black text-sm font-bold font-['Urbanist']">
                Product
              </div>
              <button
                onClick={handleClosePopup}
                className="text-black text-xl font-bold cursor-pointer"
              >
                &times;
              </button>
            </div>
            {/* ...existing code for product details popup... */}
            <div className="self-stretch inline-flex justify-start items-start gap-2.5">
              <div className="w-32 justify-start text-black text-xs font-normal font-['Urbanist']">
                Product name
              </div>
              <div className="flex-1 text-right justify-start text-black text-xs font-bold font-['Urbanist'] leading-4 tracking-tight">
                {selectedProduct.name}
              </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-start gap-2.5">
              <div className="w-32 justify-start text-black text-xs font-normal font-['Urbanist']">
                SKU ID
              </div>
              <div className="flex-1 text-right justify-start text-black text-xs font-bold font-['Urbanist'] leading-4 tracking-tight">
                {selectedProduct.sku}
              </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-start gap-2.5">
              <div className="w-32 justify-start text-black text-xs font-normal font-['Urbanist']">
                Category
              </div>
              <div className="flex-1 text-right justify-start text-black text-xs font-bold font-['Urbanist']">
                {selectedProduct.category}
              </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-start gap-2.5">
              <div className="w-32 justify-start text-black text-xs font-normal font-['Urbanist']">
                Stock Count
              </div>
              <div className="flex-1 text-right justify-start text-black text-xs font-bold font-['Urbanist']">
                {selectedProduct.stockCount}
              </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-start gap-2.5">
              <div className="w-32 justify-start text-black text-xs font-normal font-['Urbanist']">
                Brand
              </div>
              <div className="flex-1 text-right justify-start text-black text-xs font-bold font-['Urbanist']">
                {selectedProduct.brand}
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch inline-flex justify-start items-start gap-2.5">
                  <div className="w-32 justify-start text-black text-xs font-normal font-['Urbanist']">
                    Size
                  </div>
                  <div className="flex-1 text-right justify-start text-black text-xs font-bold font-['Urbanist']">
                    {selectedProduct.size}
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch inline-flex justify-start items-start gap-2.5">
                  <div className="w-32 justify-start text-black text-xs font-normal font-['Urbanist']">
                    Sell Price
                  </div>
                  <div className="flex-1 text-right justify-start text-black text-xs font-bold font-['Urbanist']">
                    {selectedProduct.sellprice}
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch inline-flex justify-start items-start gap-2.5">
                  <div className="w-32 justify-start text-black text-xs font-normal font-['Urbanist']">
                    Min.sell Price
                  </div>
                  <div className="flex-1 text-right justify-start text-black text-xs font-bold font-['Urbanist']">
                    {selectedProduct.minsellprice}
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch inline-flex justify-start items-start gap-2.5">
                  <div className="w-32 justify-start text-black text-xs font-normal font-['Urbanist']">
                    Stock
                  </div>
                  <div className="flex-1 text-right justify-start text-black text-xs font-bold font-['Urbanist']">
                    {selectedProduct.stock}
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch inline-flex justify-start items-start gap-2.5">
                  <div className="flex-1 justify-start text-black text-xs font-normal font-['Urbanist']">
                    Status
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleStatus(selectedProduct);
                    }}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 cursor-pointer ${
                      selectedProduct.isActive !== false ? "bg-primary" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                        selectedProduct.isActive !== false ? "translate-x-4" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch inline-flex justify-start items-start gap-2.5">
                  <div className="flex-1 justify-start text-black text-xs font-normal font-['Urbanist']">
                    Action
                  </div>
                  <div className="flex justify-end items-start gap-2">
                    <img
                      src={eye}
                      alt="View"
                      className="w-4 h-4 cursor-pointer"
                    />
                    <img
                      src={dotscircle}
                      alt="More"
                      className="w-4 h-4 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Popup */}
      {showDeleteConfirm && productToDelete && (
        <div className="fixed inset-0 bg-text/50 bg-opacity-50 flex items-center justify-center z-9999">
          <div className="w-123.25 p-5 bg-white rounded-[20px] inline-flex justify-start items-center gap-2.5">
            <div className="flex-1 inline-flex flex-col justify-start items-center gap-4">
              <div className="self-stretch flex flex-col justify-start items-end gap-5">
                <div className="self-stretch inline-flex justify-end items-end gap-56">
                  <div
                    className="w-6 h-6 relative cursor-pointer"
                    onClick={handleCancelDelete}
                  >
                    <img src={x} alt="Close" className="w-6 h-6" />
                  </div>
                </div>
              </div>
              <div className="self-stretch p-3 bg-white rounded-xl flex flex-col justify-center items-center gap-1">
                <div className="w-16 h-16 px-3.5 bg-cyan-400/30 rounded-[36px] flex flex-col justify-center items-center gap-7">
                  <div className="w-12 h-12 relative">
                    <img src={danger} alt="Danger Icon" className="w-12 h-12" />
                  </div>
                </div>
                <div className="self-stretch text-center justify-start text-black text-base font-semibold font-['Urbanist'] leading-6 tracking-tight">
                  Are you sure you want to continue?
                </div>
                <div className="self-stretch text-center justify-start text-gray-400 text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                  This might erase your records permanently
                </div>
              </div>
              <div className="self-stretch inline-flex justify-center items-start gap-3">
                <div
                  className="px-4 py-2 rounded-lg outline-1 -outline-offset-1 outline-cyan-400 flex justify-center items-center gap-2 cursor-pointer hover:bg-slate-50"
                  onClick={handleCancelDelete}
                >
                  <div className="text-center justify-start text-cyan-400 text-base font-semibold font-['Urbanist'] leading-6 tracking-tight">
                    Close
                  </div>
                </div>
                <div
                  className="px-4 py-2 bg-cyan-400 rounded-lg flex justify-center items-center gap-2.5 cursor-pointer hover:bg-cyan-500"
                  onClick={handleConfirmDelete}
                >
                  <div className="text-center justify-start text-white text-base font-semibold font-['Urbanist'] leading-6 tracking-tight">
                    Ok
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Product View Popup - Only for Small Devices */}
      {showMobileProductView && mobileSelectedProduct && (
        <div
          className="fixed inset-0 bg-text/50 bg-opacity-50 flex items-center justify-center z-100 md:hidden p-4"
          onClick={handleCloseMobileProductView}
        >
          <div
            className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col gap-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-5 pt-5">
              <div className="flex justify-between items-center pb-3">
                <h2 className="text-sm font-bold font-['Urbanist'] text-text">
                  Product
                </h2>
                <button
                  className="text-2xl font-bold cursor-pointer text-text hover:text-primary"
                  onClick={handleCloseMobileProductView}
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center py-2 ">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Product Name:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedProduct.name}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 ">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  SKU ID:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedProduct.sku}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 ">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Category:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedProduct.category}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 ">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Stock Count:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedProduct.stockCount}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 ">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Brand:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedProduct.brand}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 ">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Size:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedProduct.size}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 ">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Sell Price:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedProduct.sellprice}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 ">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Min. Sell Price:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedProduct.minsellprice}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 ">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Stock:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedProduct.stock}
                </span>
              </div>

              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Status:
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleStatus(mobileSelectedProduct);
                  }}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 cursor-pointer ${
                    mobileSelectedProduct.isActive !== false ? "bg-primary" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                      mobileSelectedProduct.isActive !== false ? "translate-x-4" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>

              <div className="self-stretch inline-flex justify-start items-start gap-2.5 px-4 pb-4">
                <div className="flex-1 justify-start text-black text-xs font-normal font-['Urbanist']">
                  Action
                </div>
                <div className="flex justify-end items-start gap-2">
                  <img
                    src={eye}
                    alt="View"
                    className="w-5 h-5 cursor-pointer"
                    onClick={() => {
                      handleCloseMobileProductView();
                      handleViewProduct(mobileSelectedProduct);
                    }}
                  />
                  <img
                    src={edit}
                    alt="Edit"
                    className="w-5 h-5 cursor-pointer"
                    onClick={() => {
                      handleCloseMobileProductView();
                      handleActionClick("Edit", mobileSelectedProduct);
                    }}
                  />
                  <img
                    src={trash}
                    alt="Delete"
                    className="w-5 h-5 cursor-pointer"
                    onClick={() => {
                      handleCloseMobileProductView();
                      handleActionClick("Delete", mobileSelectedProduct);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stock;
