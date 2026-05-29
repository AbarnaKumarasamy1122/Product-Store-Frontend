import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import plus from "/images/stock/plus.svg";
import arrowleft from "/images/all-products/arrowleft.svg";
import arrowright from "/images/all-products/arrowright.svg";
import toggle from "/images/stock/toggle.svg";
import eye from "/images/stock/eye.svg";
import dotscircle from "/images/stock/dotscircle.svg";
import externallink from "/images/stock/externallink.svg";
import edit from "/images/stock/edit.svg";
import trash from "/images/stock/trash.svg";
import upload from "/images/stock/upload.svg";
import Navbar from "../navbar/Navbar";
import TableField from "../common/TableField";
import FilterBar from "../common/FilterBar";
import chevrondown from "/images/all-products/chevrondown.svg";

const Stores = () => {
  const navigate = useNavigate();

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

  // Action menu state
  const [openActionMenu, setOpenActionMenu] = useState(null);

  // Mobile category view popup state
  const [showMobileCategoryView, setShowMobileCategoryView] = useState(false);
  const [mobileSelectedCategory, setMobileSelectedCategory] = useState(null);

  // Add Category popup state
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);

  // Edit Category popup state
  const [isEditCategoryOpen, setIsEditCategoryOpen] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState(null);

  // Filter options
  const filterOptions = {
    Category: ["Grocery", "Bakery", "Dairy", "Produce", "Electronics"],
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
    setCurrentPage(1);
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

  const handleToggleActionMenu = (categoryId) => {
    setOpenActionMenu(openActionMenu === categoryId ? null : categoryId);
  };

  const handleActionClick = (action, category) => {
    console.log(`${action} clicked for category:`, category);
    setOpenActionMenu(null);

    if (action === "Edit") {
      setCategoryToEdit(category);
      setIsEditCategoryOpen(true);
    }
    // Add your other action logic here
  };

  const handleRowClick = (category, e) => {
    // Navigate to SingleStoresProfile with customer data
    if (
      !e.target.closest('input[type="checkbox"]') &&
      !e.target.closest(".action-icons")
    ) {
      navigate(`/stores/${category.no}`, { state: { customer: category } });
    }

    // For mobile devices, also show mobile view
    if (
      window.innerWidth < 768 &&
      !e.target.closest('input[type="checkbox"]') &&
      !e.target.closest(".action-icons")
    ) {
      setMobileSelectedCategory(category);
      setShowMobileCategoryView(true);
    }
  };

  const handleCloseMobileCategoryView = () => {
    setShowMobileCategoryView(false);
    setMobileSelectedCategory(null);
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
      key: "customerName",
      label: "Customer",
      sortable: true,
      width: "lg:w-56 md:w-48 w-40",
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <img
            src={row.image}
            alt={value}
            className="w-8 h-8 md:w-10 md:h-10 object-cover rounded-full shrink-0"
          />
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-text font-['Urbanist'] font-normal lg:text-base md:text-sm text-xs truncate">
              {value}
            </span>
            <span className="text-secondary font-['Urbanist'] font-normal lg:text-sm md:text-xs text-xs truncate">
              {row.email}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "mobile",
      label: "Mobile",
      sortable: true,
      width: "lg:w-36 md:w-32 w-28",
    },
    {
      key: "created",
      label: "Created",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-44 md:w-40 w-36",
    },
    {
      key: "balance",
      label: "Balance",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-32 md:w-28 w-24",
    },
    {
      key: "orders",
      label: "No. of Orders",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-40 md:w-36 w-32",
    },
    {
      key: "invoices",
      label: "No. of Invoices",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-40 md:w-36 w-32",
    },
    {
      key: "status",
      label: "Status",
      sortable: false,
      width: "lg:w-28 md:w-24 w-20",
      render: (value) => (
        <span
          className={`px-2 py-1 rounded text-xs ${
            value === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {value}
        </span>
      ),
    },
  ];

  // Sample store/customer data
  const allTableData = [
    {
      no: 1,
      customerName: "Michael Johnson",
      email: "michael.johnson@example.com",
      mobile: "+61 456 123 184",
      image: "/images/all-products/person.png",
      created: "17 Nov 2023, 04:17 PM",
      balance: "$4,82.00",
      orders: "(1) $3,644.00",
      invoices: "(1) $4,460.00",
      status: "Active",
    },
    {
      no: 2,
      customerName: "Sarah Williams",
      email: "sarah.williams@example.com",
      mobile: "+61 456 789 012",
      image: "/images/all-products/person.png",
      created: "18 Nov 2023, 10:30 AM",
      balance: "$2,345.00",
      orders: "(3) $5,230.00",
      invoices: "(2) $3,890.00",
      status: "Active",
    },
    {
      no: 3,
      customerName: "David Brown",
      email: "david.brown@example.com",
      mobile: "+61 456 345 678",
      image: "/images/all-products/person.png",
      created: "19 Nov 2023, 02:15 PM",
      balance: "$1,523.00",
      orders: "(2) $4,120.00",
      invoices: "(1) $2,650.00",
      status: "Inactive",
    },
    {
      no: 4,
      customerName: "Emma Wilson",
      email: "emma.wilson@example.com",
      mobile: "+61 456 901 234",
      image: "/images/all-products/person.png",
      created: "20 Nov 2023, 09:45 AM",
      balance: "$3,892.00",
      orders: "(4) $7,560.00",
      invoices: "(3) $5,430.00",
      status: "Active",
    },
    {
      no: 5,
      customerName: "James Taylor",
      email: "james.taylor@example.com",
      mobile: "+61 456 567 890",
      image: "/images/all-products/person.png",
      created: "21 Nov 2023, 03:20 PM",
      balance: "$5,234.00",
      orders: "(2) $3,450.00",
      invoices: "(2) $4,120.00",
      status: "Active",
    },
    {
      no: 6,
      customerName: "Olivia Martinez",
      email: "olivia.martinez@example.com",
      mobile: "+61 456 234 567",
      image: "/images/all-products/person.png",
      created: "22 Nov 2023, 11:00 AM",
      balance: "$2,678.00",
      orders: "(5) $8,920.00",
      invoices: "(4) $6,340.00",
      status: "Active",
    },
    {
      no: 7,
      customerName: "William Anderson",
      email: "william.anderson@example.com",
      mobile: "+61 456 890 123",
      image: "/images/all-products/person.png",
      created: "23 Nov 2023, 01:30 PM",
      balance: "$4,156.00",
      orders: "(3) $6,780.00",
      invoices: "(3) $5,230.00",
      status: "Active",
    },
    {
      no: 8,
      customerName: "Sophia Garcia",
      email: "sophia.garcia@example.com",
      mobile: "+61 456 678 901",
      image: "/images/all-products/person.png",
      created: "24 Nov 2023, 04:00 PM",
      balance: "$1,890.00",
      orders: "(1) $2,340.00",
      invoices: "(1) $3,120.00",
      status: "Inactive",
    },
  ];

  // Filter data based on search query
  const filteredData = allTableData.filter((item) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        item.customerName.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.mobile.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const tableData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handlePrev = () => {
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));
  };

  const handlePageClick = (page) => {
    setCurrentPage(page);
  };

  return (
    <div id="category-page" className="w-full bg-background">
      <Navbar />
      <div className="w-full flex flex-col items-start gap-3 md:gap-4 mt-1 md:mt-2 lg:mt-3 lg:px-6 md:px-5 px-2">
        <div
          id="category-container"
          className="flex p-2 md:p-3 flex-col items-start gap-3 md:gap-4 lg:gap-5 self-stretch rounded-xl md:rounded-2xl bg-foreground"
        >
          <div className="flex items-center justify-between self-stretch">
            <p className="text-text font-['Urbanist'] font-bold lg:text-2xl md:text-xl text-lg">
              Stores
            </p>
            <button
              className="flex items-center content-center gap-1.5 md:gap-2.5 px-2 md:px-3 lg:px-4 py-1.5 md:py-2 rounded-lg bg-primary cursor-pointer"
              onClick={() => setIsAddCategoryOpen(true)}
            >
              <img
                src={plus}
                alt="Plus Icon"
                className="w-5 h-5 md:w-6 md:h-6"
              />
              <span className="text-foreground text-center font-['Urbanist'] font-semibold lg:text-base md:text-sm text-xs">
                New Stores
              </span>
            </button>
          </div>

          <div
            id="category-list"
            className="flex flex-col items-start gap-2 md:gap-3 self-stretch"
          >
            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              searchPlaceholder="Search Customers"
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
            showMobileView={showMobileCategoryView}
            minWidth="1200px"
            renderActions={(row) => (
              <>
                <div className="flex px-2 md:px-3 py-1 gap-1 content-end items-start flex-1 self-stretch action-icons">
                  <img
                    src={eye}
                    alt="View"
                    className="w-5 h-5 md:w-6 md:h-6 cursor-pointer"
                  />
                  <img
                    src={dotscircle}
                    alt="Actions"
                    className="w-5 h-5 md:w-6 md:h-6 cursor-pointer"
                    onClick={() => handleToggleActionMenu(row.no)}
                  />
                </div>
                {openActionMenu === row.no && (
                  <div className="absolute left-0 top-full mt-1 z-50">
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
                )}
              </>
            )}
          />
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-col items-center gap-2.5 self-stretch mb-10">
        <div className="flex items-center justify-center self-stretch">
          <div className="flex p-3 items-center gap-8 rounded-md bg-foreground">
            <button
              className="flex px-2 py-1 items-center gap-1 rounded-sm disabled:opacity-50"
              onClick={handlePrev}
              disabled={currentPage === 1}
            >
              <img src={arrowleft} className="w-3 h-3" alt="Previous" />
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
              <img src={arrowright} className="w-3 h-3" alt="Next" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Category View Popup */}
      {showMobileCategoryView && mobileSelectedCategory && (
        <div
          className="fixed inset-0 bg-text/50 bg-opacity-50 flex items-center justify-center z-100 md:hidden p-4"
          onClick={handleCloseMobileCategoryView}
        >
          <div
            className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col gap-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-5 pt-5">
              <div className="flex justify-between items-center pb-3">
                <h2 className="text-sm font-bold font-['Urbanist'] text-text">
                  Brand
                </h2>
                <button
                  className="text-2xl font-bold cursor-pointer text-text hover:text-primary"
                  onClick={handleCloseMobileCategoryView}
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {/* <div className="flex justify-between items-center py-2">
                <span className="text-sm font-semibold font-['Urbanist'] text-text">
                  No:
                </span>
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  {mobileSelectedCategory.no}
                </span>
              </div> */}
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Brand Name:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.brandName}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Brand ID:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.brandId}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Image:
                </span>
                <img
                  src={mobileSelectedCategory.image}
                  alt={mobileSelectedCategory.brandName}
                  className="w-10 h-10 object-cover rounded-full"
                />
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Created:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.created}
                </span>
              </div>
              {/* <div className="flex justify-between items-center py-2">
                <span className="text-sm font-semibold font-['Urbanist'] text-text">
                  Status:
                </span>
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  {mobileSelectedCategory.status}
                </span>
              </div> */}

              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Status:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {/* {mobileSelectedProduct.status} */}
                  <img src={toggle} alt="Status Toggle" className="w-7 h-7" />
                </span>
              </div>

              <div className="self-stretch inline-flex justify-start items-start gap-2.5">
                <div className="flex-1 justify-start text-black text-xs font-normal font-['Urbanist']">
                  Action
                </div>
                <div className="flex justify-end items-start gap-2">
                  <img
                    src={eye}
                    alt="View"
                    className="w-5 h-5 cursor-pointer"
                  />
                  <img
                    src={dotscircle}
                    alt="More"
                    className="w-5 h-5 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add New Category Popup */}
      {isAddCategoryOpen && (
        <div
          className="fixed inset-0 bg-text/50 bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setIsAddCategoryOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col gap-2.5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-4 md:px-6 pt-4 md:pt-6">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg md:text-xl font-bold font-['Urbanist'] text-text">
                  Create Brand
                </h2>
                <button
                  className="text-2xl font-bold cursor-pointer text-text hover:text-primary"
                  onClick={() => setIsAddCategoryOpen(false)}
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {/* Left Side - Brand Name, Brand ID, Active */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col">
                  <label className="mb-2 text-sm md:text-base font-semibold font-['Urbanist'] text-text">
                    Brand Name
                  </label>
                  <div className="relative">
                    <select
                      className="w-full border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-sm md:text-base font-normal appearance-none bg-white focus:border-primary"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      <option>Nike</option>
                      <option>Adidas</option>
                      <option>Puma</option>
                      <option>Samsung</option>
                      <option>Apple</option>
                      <option>Sony</option>
                      <option>LG</option>
                      <option>Dell</option>
                    </select>
                    <img
                      src={chevrondown}
                      className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      alt="Chevron Down"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="mb-2 text-sm md:text-base font-semibold font-['Urbanist'] text-text">
                    Brand ID
                  </label>
                  <div className="relative">
                    <select
                      className="w-full border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-sm md:text-base font-normal appearance-none bg-white focus:border-primary"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      <option>BRN-001</option>
                      <option>BRN-002</option>
                      <option>BRN-003</option>
                      <option>BRN-004</option>
                      <option>BRN-005</option>
                      <option>BRN-006</option>
                      <option>BRN-007</option>
                      <option>BRN-008</option>
                    </select>
                    <img
                      src={chevrondown}
                      className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      alt="Chevron Down"
                    />
                  </div>
                </div>

                {/* Active Checkbox */}
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="checkbox"
                    id="activeCheckAdd"
                    className="w-4 h-4 accent-primary cursor-pointer"
                  />
                  <label
                    htmlFor="activeCheckAdd"
                    className="text-sm md:text-base font-normal font-['Urbanist'] text-text cursor-pointer"
                  >
                    Active
                  </label>
                </div>
              </div>

              {/* Right Side - File Upload Section */}
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-primary rounded-xl p-4 md:p-6 min-h-45">
                <div className="flex flex-col items-center gap-2">
                  <img
                    src={upload}
                    alt="Upload Icon"
                    className="w-10 h-10 md:w-12 md:h-12"
                  />
                  <span className="text-text text-sm md:text-base font-bold font-['Urbanist'] text-center">
                    Choose a file or drag & drop it here
                  </span>
                  <span className="text-xs md:text-sm font-normal font-['Urbanist'] text-text text-center">
                    JPEG, PNG, PDF, and MP4 formats.
                    <br />
                    (Max. File size: 25 MB)
                  </span>
                  <button
                    type="button"
                    className="mt-2 px-6 py-2 border text-sm md:text-base font-semibold font-['Urbanist'] border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
                  >
                    Browse
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-row justify-end gap-2 md:gap-3 mt-4">
              <button
                type="button"
                className="w-full md:w-auto font-['Urbanist'] text-sm md:text-base font-semibold px-6 md:px-8 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
                onClick={() => setIsAddCategoryOpen(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-full md:w-auto font-['Urbanist'] text-sm md:text-base font-semibold px-6 md:px-8 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
                onClick={(e) => {
                  e.preventDefault();
                  console.log("New brand created");
                  setIsAddCategoryOpen(false);
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Category Popup */}
      {isEditCategoryOpen && categoryToEdit && (
        <div
          className="fixed inset-0 bg-text/50 bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setIsEditCategoryOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto p-4 md:p-6 bg-background rounded-2xl flex flex-col gap-2.5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-4 md:px-6 pt-4 md:pt-6">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg md:text-xl font-bold font-['Urbanist'] text-text">
                  Edit Brand
                </h2>
                <button
                  className="text-2xl font-bold cursor-pointer text-text hover:text-primary"
                  onClick={() => setIsEditCategoryOpen(false)}
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {/* Left Side - Brand Name, Brand ID, Active */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col">
                  <label className="mb-2 text-sm md:text-base font-semibold font-['Urbanist'] text-text">
                    Brand Name
                  </label>
                  <div className="relative">
                    <select
                      className="w-full border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-sm md:text-base font-normal appearance-none bg-white"
                      defaultValue={categoryToEdit.brandName}
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      <option>Nike</option>
                      <option>Adidas</option>
                      <option>Puma</option>
                      <option>Samsung</option>
                      <option>Apple</option>
                      <option>Sony</option>
                      <option>LG</option>
                      <option>Dell</option>
                    </select>
                    <img
                      src={chevrondown}
                      className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      alt="Chevron Down"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="mb-2 text-sm md:text-base font-semibold font-['Urbanist'] text-text">
                    Brand ID
                  </label>
                  <div className="relative">
                    <select
                      className="w-full border border-border p-[8px_16px_8px_20px] rounded-lg font-['Urbanist'] text-accent text-sm md:text-base font-normal appearance-none bg-white"
                      defaultValue={categoryToEdit.brandId}
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      <option>BRN-001</option>
                      <option>BRN-002</option>
                      <option>BRN-003</option>
                      <option>BRN-004</option>
                      <option>BRN-005</option>
                      <option>BRN-006</option>
                      <option>BRN-007</option>
                      <option>BRN-008</option>
                    </select>
                    <img
                      src={chevrondown}
                      className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      alt="Chevron Down"
                    />
                  </div>
                </div>

                {/* Active Checkbox */}
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="checkbox"
                    id="activeCheck"
                    className="w-4 h-4 accent-primary cursor-pointer"
                    defaultChecked={categoryToEdit.status === "Active"}
                  />
                  <label
                    htmlFor="activeCheck"
                    className="text-sm md:text-base font-normal font-['Urbanist'] text-text cursor-pointer"
                  >
                    Active
                  </label>
                </div>
              </div>

              {/* Right Side - File Upload Section */}
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-primary rounded-xl p-4 md:p-6 min-h-45">
                <div className="flex flex-col items-center gap-2">
                  <img
                    src={upload}
                    alt="Upload Icon"
                    className="w-10 h-10 md:w-12 md:h-12"
                  />
                  <span className="text-text text-sm md:text-base font-bold font-['Urbanist'] text-center">
                    Choose a file or drag & drop it here
                  </span>
                  <span className="text-xs md:text-sm font-normal font-['Urbanist'] text-text text-center">
                    JPEG, PNG, PDG, and MP4 formats.
                    <br />
                    (Max. File size: 25 MB)
                  </span>
                  <button
                    type="button"
                    className="mt-2 px-6 py-2 border text-sm md:text-base font-semibold font-['Urbanist'] border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
                  >
                    Browse
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-row justify-end gap-2 md:gap-3 mt-4">
              <button
                type="button"
                className="w-full md:w-auto font-['Urbanist'] text-sm md:text-base font-semibold px-6 md:px-8 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
                onClick={() => setIsEditCategoryOpen(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-full md:w-auto font-['Urbanist'] text-sm md:text-base font-semibold px-6 md:px-8 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
                onClick={(e) => {
                  e.preventDefault();
                  console.log("Brand updated:", categoryToEdit);
                  setIsEditCategoryOpen(false);
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stores;
