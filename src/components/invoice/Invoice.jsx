import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import plus from "/images/stock/plus.svg";
import FilterBar from "../common/FilterBar";
import chevrondown from "/images/all-products/chevrondown.svg";
import arrowleft from "/images/all-products/arrowleft.svg";
import arrowright from "/images/all-products/arrowright.svg";
import dollar from "/images/orders/dollar.svg";
import fileplus from "/images/orders/fileplus.svg";
import bell from "/images/orders/bell.svg";
import envelope from "/images/orders/envelope.svg";
import chat from "/images/orders/chat.svg";
import download from "/images/orders/download.svg";
import dotscircle from "/images/stock/dotscircle.svg";
import externallink from "/images/stock/externallink.svg";
import dollarblue from "/images/orders/dollarblue.svg";
import editblue from "/images/orders/editblue.svg";
import box from "/images/stock/box.png";
import file from "/images/orders/file.svg";
import Navbar from "../navbar/Navbar";
import TableField from "../common/TableField";

const Invoice = () => {
  const transactions = [
    "Location",
    "Stock Type",
    "Stock Status",
    "Brand",
    "Price Range",
  ];

  // Filter states
  const [filters, setFilters] = useState({
    location: "all",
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
    Location: ["Melbourne", "Sydney", "Brisbane", "Perth", "Adelaide"],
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
      location: "all",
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

  const navigate = useNavigate();

  const handleRowClick = (invoice, e) => {
    // Don't navigate if clicking on checkbox or action icons
    if (
      e.target.closest('input[type="checkbox"]') ||
      e.target.closest(".action-icons")
    ) {
      return;
    }

    // Navigate to single invoice page - remove # from invoiceId for URL
    const cleanInvoiceId = invoice.invoiceId.replace("#", "").replace("-", "");
    navigate(`/invoice/${cleanInvoiceId}`, { state: { invoice } });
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
      key: "invoiceId",
      label: "Invoice ID",
      sortable: true,
      width: "lg:w-28 md:w-24 w-20",
    },
    {
      key: "created",
      label: "Created",
      sortable: true,
      width: "lg:w-44 md:w-40 w-32",
    },
    {
      key: "billedTo",
      label: "Billed To",
      sortable: false,
      width: "lg:w-56 md:w-48 w-40",
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <img
            src={row.image}
            alt={value}
            className="w-8 h-8 md:w-10 md:h-10 object-cover rounded-full shrink-0"
          />
          <div className="flex flex-col">
            <span className="text-text font-['Urbanist'] font-normal lg:text-base md:text-sm text-xs">
              {value}
            </span>
            <span className="text-secondary font-['Urbanist'] font-normal lg:text-sm md:text-xs text-[10px]">
              {row.email}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "subTotal",
      label: "Sub Total",
      sortable: true,
      width: "lg:w-32 md:w-28 w-24",
      hideOnMobile: true,
    },
    {
      key: "taxRate",
      label: "TAX Rate",
      sortable: false,
      width: "lg:w-24 md:w-20 w-16",
      hideOnMobile: true,
    },
    {
      key: "taxAmount",
      label: "TAX Amount",
      sortable: false,
      width: "lg:w-32 md:w-28 w-24",
      hideOnMobile: true,
    },
    {
      key: "total",
      label: "Total",
      sortable: true,
      width: "lg:w-32 md:w-28 w-24",
      hideOnMobile: true,
    },
    {
      key: "amountPaid",
      label: "Amount Paid",
      sortable: false,
      width: "lg:w-32 md:w-28 w-24",
      hideOnMobile: true,
    },
    {
      key: "balance",
      label: "Balance",
      sortable: true,
      width: "lg:w-28 md:w-24 w-20",
      hideOnMobile: true,
    },
    {
      key: "invoiceStatus",
      label: "Invoice Status",
      sortable: true,
      width: "lg:w-32 md:w-28 w-24",
      hideOnMobile: true,
      render: (value) => (
        <span
          className={`px-2 py-1 rounded-md text-xs font-semibold ${
            value === "Paid"
              ? "bg-green-100 text-green-700"
              : value === "Unpaid"
                ? "bg-yellow-100 text-yellow-700"
                : value === "Overdue"
                  ? "bg-red-100 text-red-700"
                  : "bg-gray-100 text-gray-700"
          }`}
        >
          {value}
        </span>
      ),
    },
  ];

  // Sample invoice data
  const allTableData = [
    {
      no: 1,
      invoiceId: "41251",
      created: "9 Dec 2023, 04:17 PM",
      billedTo: "Michael Johnson",
      email: "michael.johnson@email.com",
      subTotal: "$2,200.00",
      taxRate: "10%",
      taxAmount: "$220.00",
      total: "$2,420.00",
      amountPaid: "$2,200.00",
      balance: "$220.00",
      invoiceStatus: "Unpaid",
      image: "/images/all-products/person.png",
    },
    {
      no: 2,
      invoiceId: "41252",
      created: "9 Dec 2023, 04:17 PM",
      billedTo: "Michael Johnson",
      email: "michael.johnson@email.com",
      subTotal: "$2,200.00",
      taxRate: "10%",
      taxAmount: "$220.00",
      total: "$2,420.00",
      amountPaid: "$2,200.00",
      balance: "$220.00",
      invoiceStatus: "Unpaid",
      image: "/images/all-products/person.png",
    },
    {
      no: 3,
      invoiceId: "41253",
      created: "9 Dec 2023, 04:17 PM",
      billedTo: "Sarah Williams",
      email: "sarah.williams@email.com",
      subTotal: "$2,200.00",
      taxRate: "10%",
      taxAmount: "$220.00",
      total: "$2,420.00",
      amountPaid: "$2,200.00",
      balance: "$220.00",
      invoiceStatus: "Unpaid",
      image: "/images/all-products/person.png",
    },
    {
      no: 4,
      invoiceId: "41254",
      created: "9 Dec 2023, 04:17 PM",
      billedTo: "David Brown",
      email: "david.brown@email.com",
      subTotal: "$2,200.00",
      taxRate: "10%",
      taxAmount: "$220.00",
      total: "$2,420.00",
      amountPaid: "$2,200.00",
      balance: "$220.00",
      invoiceStatus: "Unpaid",
      image: "/images/all-products/person.png",
    },
    {
      no: 5,
      invoiceId: "41255",
      created: "9 Dec 2023, 04:17 PM",
      billedTo: "Emma Wilson",
      email: "emma.wilson@email.com",
      subTotal: "$2,200.00",
      taxRate: "10%",
      taxAmount: "$220.00",
      total: "$2,420.00",
      amountPaid: "$2,200.00",
      balance: "$220.00",
      invoiceStatus: "Unpaid",
      image: "/images/all-products/person.png",
    },
    {
      no: 6,
      invoiceId: "41256",
      created: "9 Dec 2023, 04:17 PM",
      billedTo: "James Taylor",
      email: "james.taylor@email.com",
      subTotal: "$2,200.00",
      taxRate: "10%",
      taxAmount: "$220.00",
      total: "$2,420.00",
      amountPaid: "$2,200.00",
      balance: "$220.00",
      invoiceStatus: "Unpaid",
      image: "/images/all-products/person.png",
    },
    {
      no: 7,
      invoiceId: "41257",
      created: "9 Dec 2023, 04:17 PM",
      billedTo: "Olivia Martinez",
      email: "olivia.martinez@email.com",
      subTotal: "$2,200.00",
      taxRate: "10%",
      taxAmount: "$220.00",
      total: "$2,420.00",
      amountPaid: "$2,200.00",
      balance: "$220.00",
      invoiceStatus: "Unpaid",
      image: "/images/all-products/person.png",
    },
    {
      no: 8,
      invoiceId: "41258",
      created: "9 Dec 2023, 04:17 PM",
      billedTo: "William Anderson",
      email: "william.anderson@email.com",
      subTotal: "$2,200.00",
      taxRate: "10%",
      taxAmount: "$220.00",
      total: "$2,420.00",
      amountPaid: "$2,200.00",
      balance: "$220.00",
      invoiceStatus: "Unpaid",
      image: "/images/all-products/person.png",
    },
  ];

  // Filter data based on search query
  const filteredData = allTableData.filter((item) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        item.invoiceId.toLowerCase().includes(query) ||
        item.billedTo.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query)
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
              All Invoice Table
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
                New Invoice
              </span>
            </button>
          </div>

          {/* Order Status Cards */}
          <div className="grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-4 self-stretch">
            {/* All Orders */}
            <div className="flex items-center p-2 md:p-3 h-20 md:h-22 rounded-xl md:rounded-2xl shadow-md">
              <div className="flex flex-col justify-between items-start flex-1 gap-1">
                <div className="flex px-1.5 md:px-2 py-0.5 md:py-1 content-center items-center gap-1 rounded-md bg-background">
                  <p className="text-primary text-xs md:text-base font-bold font-['Urbanist']">
                    All Invoice
                  </p>
                </div>
                <p className="text-text text-xs md:text-base font-normal font-['Urbanist']">
                  $15,851.93
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-1">
                <img
                  src={box}
                  className="w-7 h-7 md:w-9 md:h-9"
                  alt="All Orders"
                />
                <p className="text-text text-right text-lg md:text-xl font-bold font-['Urbanist']">
                  250
                </p>
              </div>
            </div>

            {/* New Orders */}
            <div className="flex items-center p-2 md:p-3 h-20 md:h-22 rounded-xl md:rounded-2xl  shadow-md">
              <div className="flex flex-col justify-between items-start flex-1 gap-1">
                <div className="flex px-1.5 md:px-2 py-0.5 md:py-1 content-center items-center gap-1 rounded-md bg-background">
                  <p className="text-accent text-xs md:text-base font-bold font-['Urbanist']">
                    Paid
                  </p>
                </div>
                <p className="text-text text-xs md:text-base font-normal font-['Urbanist']">
                  $15,851.93
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-1">
                <img
                  src={box}
                  className="w-7 h-7 md:w-9 md:h-9"
                  alt="Paid Invoices"
                />
                <p className="text-text text-right text-lg md:text-xl font-bold font-['Urbanist']">
                  45
                </p>
              </div>
            </div>

            {/* Confirmed Orders */}
            <div className="flex items-center p-2 md:p-3 h-20 md:h-22 rounded-xl md:rounded-2xl shadow-md">
              <div className="flex flex-col justify-between items-start flex-1 gap-1">
                <div className="flex px-1.5 md:px-2 py-0.5 md:py-1 content-center items-center gap-1 rounded-md bg-background">
                  <p className="text-green-500 text-xs md:text-base font-bold font-['Urbanist']">
                    Unpaid
                  </p>
                </div>
                <p className="text-text text-xs md:text-base font-normal font-['Urbanist']">
                  $15,851.93
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-1">
                <img
                  src={box}
                  className="w-7 h-7 md:w-9 md:h-9"
                  alt="Confirmed Orders"
                />
                <p className="text-text text-right text-lg md:text-xl font-bold font-['Urbanist']">
                  82
                </p>
              </div>
            </div>

            {/* Pending Orders */}
            <div className="flex items-center p-2 md:p-3 h-20 md:h-22 rounded-xl md:rounded-2xl shadow-md">
              <div className="flex flex-col justify-between items-start flex-1 gap-1">
                <div className="flex px-1.5 md:px-2 py-0.5 md:py-1 content-center items-center gap-1 rounded-md bg-background">
                  <p className="text-yellow-500 text-xs md:text-base font-bold font-['Urbanist']">
                    Overdue
                  </p>
                </div>
                <p className="text-text text-xs md:text-base font-normal font-['Urbanist']">
                  $15,851.93
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-1">
                <img
                  src={box}
                  className="w-7 h-7 md:w-9 md:h-9"
                  alt="Overdue Orders"
                />
                <p className="text-text text-right text-lg md:text-xl font-bold font-['Urbanist']">
                  38
                </p>
              </div>
            </div>

            {/* Processing Orders */}
            <div className="flex items-center p-2 md:p-3 h-20 md:h-22 rounded-xl md:rounded-2xl shadow-md">
              <div className="flex flex-col justify-between items-start flex-1 gap-1">
                <div className="flex px-1.5 md:px-2 py-0.5 md:py-1 content-center items-center gap-1 rounded-md bg-background">
                  <p className="text-red-500 text-xs md:text-base font-bold font-['Urbanist']">
                    Cancelled
                  </p>
                </div>
                <p className="text-text text-xs md:text-base font-normal font-['Urbanist']">
                  $15,851.93
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-1">
                <img
                  src={box}
                  className="w-7 h-7 md:w-9 md:h-9"
                  alt="Cancelled Invoices"
                />
                <p className="text-text text-right text-lg md:text-xl font-bold font-['Urbanist']">
                  29
                </p>
              </div>
            </div>

            {/* Delivered Orders */}
            <div className="flex items-center p-2 md:p-3 h-20 md:h-22 rounded-xl md:rounded-2xl shadow-md">
              <div className="flex flex-col justify-between items-start flex-1 gap-1">
                <div className="flex px-1.5 md:px-2 py-0.5 md:py-1 content-center items-center gap-1 rounded-md bg-background">
                  <p className="text-blue-500 text-xs md:text-base font-bold font-['Urbanist']">
                    Delivered
                  </p>
                </div>
                <p className="text-text text-xs md:text-base font-normal font-['Urbanist']">
                  $2,450.43
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-1">
                <img
                  src={box}
                  className="w-7 h-7 md:w-9 md:h-9"
                  alt="Delivered Invoices"
                />
                <p className="text-text text-right text-lg md:text-xl font-bold font-['Urbanist']">
                  43
                </p>
              </div>
            </div>

            {/* Cancelled Orders */}
            <div className="flex items-center p-2 md:p-3 h-20 md:h-22 rounded-xl md:rounded-2xl shadow-md">
              <div className="flex flex-col justify-between items-start flex-1 gap-1">
                <div className="flex px-1.5 md:px-2 py-0.5 md:py-1 content-center items-center gap-1 rounded-md bg-background">
                  <p className="text-orange-500 text-xs md:text-base font-bold font-['Urbanist']">
                    Cancelled
                  </p>
                </div>
                <p className="text-text text-xs md:text-base font-normal font-['Urbanist']">
                  $430.00
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-1">
                <img
                  src={box}
                  className="w-7 h-7 md:w-9 md:h-9"
                  alt="Cancelled Orders"
                />
                <p className="text-text text-right text-lg md:text-xl font-bold font-['Urbanist']">
                  13
                </p>
              </div>
            </div>
          </div>

          <div
            id="category-list"
            className="flex flex-col items-start gap-2 md:gap-3 self-stretch"
          >
            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              searchPlaceholder="Search Invoices"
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
            minWidth="1400px"
            renderActions={(row) => (
              <>
                <div className="flex px-2 md:px-3 py-1 gap-1 content-end items-start flex-1 self-stretch action-icons">
                  <img
                    src={externallink}
                    alt="External Link Icon"
                    className="w-4 h-4 md:w-6 md:h-6 cursor-pointer"
                  />
                  <img
                    src={file}
                    alt="File Icon"
                    className="w-4 h-4 md:w-6 md:h-6 cursor-pointer"
                  />
                  <img
                    src={dollarblue}
                    alt="Dollar Icon"
                    className="w-4 h-4 md:w-6 md:h-6 cursor-pointer"
                  />
                  <img
                    src={editblue}
                    alt="Edit Icon"
                    className="w-4 h-4 md:w-6 md:h-6 cursor-pointer"
                  />
                  <img
                    src={dotscircle}
                    alt="Actions"
                    className="w-4 h-4 md:w-6 md:h-6 cursor-pointer"
                    onClick={() => handleToggleActionMenu(row.no)}
                  />
                </div>
                {openActionMenu === row.no && (
                  <div className="absolute left-0 top-full mt-1 z-50">
                    <div className="w-44 py-3 bg-white rounded-2xl shadow-[0px_1px_3px_0px_rgba(166,175,195,0.40)] inline-flex flex-col justify-start items-start gap-2">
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
                              src={dollar}
                              className="w-4 h-4"
                              alt="Dollar Icon"
                            />
                          </div>
                          <div className="flex-1 justify-start text-black text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                            Record Payment
                          </div>
                        </div>
                        <div
                          className="self-stretch px-4 py-2 bg-white inline-flex justify-start items-center gap-2.5 overflow-hidden cursor-pointer hover:bg-slate-100"
                          onClick={() => handleActionClick("Edit", row)}
                        >
                          <div className="w-4 h-4 relative">
                            <img
                              src={fileplus}
                              className="w-4 h-4"
                              alt="File Plus Icon"
                            />
                          </div>
                          <div className="flex-1 justify-start text-black text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                            Request Payment
                          </div>
                        </div>
                        <div
                          className="self-stretch px-4 py-2 bg-white inline-flex justify-start items-center gap-2.5 overflow-hidden cursor-pointer hover:bg-slate-100"
                          onClick={() => handleActionClick("Edit", row)}
                        >
                          <div className="w-4 h-4 relative">
                            <img
                              src={bell}
                              className="w-4 h-4"
                              alt="Bell Icon"
                            />
                          </div>
                          <div className="flex-1 justify-start text-black text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                            Payment Reminder
                          </div>
                        </div>
                        <div
                          className="self-stretch px-4 py-2 bg-white inline-flex justify-start items-center gap-2.5 overflow-hidden cursor-pointer hover:bg-slate-100"
                          onClick={() => handleActionClick("Edit", row)}
                        >
                          <div className="w-4 h-4 relative">
                            <img
                              src={envelope}
                              className="w-4 h-4"
                              alt="Envelope Icon"
                            />
                          </div>
                          <div className="flex-1 justify-start text-black text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                            Send Email
                          </div>
                        </div>
                        <div
                          className="self-stretch px-4 py-2 bg-white inline-flex justify-start items-center gap-2.5 overflow-hidden cursor-pointer hover:bg-slate-100"
                          onClick={() => handleActionClick("Edit", row)}
                        >
                          <div className="w-4 h-4 relative">
                            <img
                              src={chat}
                              className="w-4 h-4"
                              alt="Chat Icon"
                            />
                          </div>
                          <div className="flex-1 justify-start text-black text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                            Send WhatsApp
                          </div>
                        </div>
                        <div
                          className="self-stretch px-4 py-2 bg-white inline-flex justify-start items-center gap-2.5 overflow-hidden cursor-pointer hover:bg-slate-100"
                          onClick={() => handleActionClick("Edit", row)}
                        >
                          <div className="w-4 h-4 relative">
                            <img
                              src={download}
                              className="w-4 h-4"
                              alt="Download Icon"
                            />
                          </div>
                          <div className="flex-1 justify-start text-black text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                            Download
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
          className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-100 md:hidden p-4"
          onClick={handleCloseMobileCategoryView}
        >
          <div
            className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col gap-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-5 pt-5">
              <div className="flex justify-between items-center pb-3">
                <h2 className="text-sm font-bold font-['Urbanist'] text-text">
                  Invoice Details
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
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Invoice ID:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.invoiceId}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Created:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.created}
                </span>
              </div>
              <div className="flex justify-between items-start py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Billed To:
                </span>
                <div className="flex flex-col items-end">
                  <span className="text-xs font-bold font-['Urbanist'] text-text">
                    {mobileSelectedCategory.billedTo}
                  </span>
                  <span className="text-xs font-normal font-['Urbanist'] text-secondary">
                    {mobileSelectedCategory.email}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Sub Total:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.subTotal}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  TAX Rate:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.taxRate}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  TAX Amount:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.taxAmount}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Total:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.total}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Amount Paid:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.amountPaid}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Balance:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.balance}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Invoice Status:
                </span>
                <span
                  className={`text-xs font-bold font-['Urbanist'] px-2 py-1 rounded-md ${
                    mobileSelectedCategory.invoiceStatus === "Paid"
                      ? "bg-green-100 text-green-700"
                      : mobileSelectedCategory.invoiceStatus === "Unpaid"
                        ? "bg-yellow-100 text-yellow-700"
                        : mobileSelectedCategory.invoiceStatus === "Overdue"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {mobileSelectedCategory.invoiceStatus}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Image:
                </span>
                <img
                  src={mobileSelectedCategory.image}
                  alt={mobileSelectedCategory.billedTo}
                  className="w-10 h-10 object-cover rounded-full"
                />
              </div>

              <div className="self-stretch inline-flex justify-start items-start gap-2.5">
                <div className="flex-1 justify-start text-black text-xs font-normal font-['Urbanist']">
                  Action
                </div>
                <div className="flex justify-end items-start gap-2">
                  <img
                    src={externallink}
                    alt="External Link"
                    className="w-5 h-5 cursor-pointer"
                  />
                  <img
                    src={file}
                    alt="File"
                    className="w-5 h-5 cursor-pointer"
                  />
                  <img
                    src={dollarblue}
                    alt="dollar"
                    className="w-5 h-5 cursor-pointer"
                  />
                  <img
                    src={editblue}
                    alt="edit"
                    className="w-5 h-5 cursor-pointer"
                  />
                  <img
                    src={dotscircle}
                    alt="dotcircle"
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
          className="fixed inset-0 bg-black/50 bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setIsAddCategoryOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col gap-2.5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-4 md:px-6 pt-4 md:pt-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg md:text-xl font-bold font-['Urbanist'] text-text">
                  Create Invoice
                </h2>
                <button
                  className="text-2xl font-bold cursor-pointer text-text hover:text-primary"
                  onClick={() => setIsAddCategoryOpen(false)}
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Invoice ID
                </label>
                <input
                  type="text"
                  placeholder="Enter Invoice ID"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Created Date
                </label>
                <input
                  type="datetime-local"
                  placeholder="Select Date"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Billed To
                </label>
                <input
                  type="text"
                  placeholder="Enter customer name"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Sub Total
                </label>
                <input
                  type="text"
                  placeholder="$0.00"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  TAX Rate
                </label>
                <input
                  type="text"
                  placeholder="10%"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  TAX Amount
                </label>
                <input
                  type="text"
                  placeholder="$0.00"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Total
                </label>
                <input
                  type="text"
                  placeholder="$0.00"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Amount Paid
                </label>
                <input
                  type="text"
                  placeholder="$0.00"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Balance
                </label>
                <input
                  type="text"
                  placeholder="$0.00"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Invoice Status
                </label>
                <div className="relative">
                  <select
                    className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal appearance-none bg-white focus:outline-primary"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select Status
                    </option>
                    <option>Paid</option>
                    <option>Unpaid</option>
                    <option>Overdue</option>
                    <option>Cancelled</option>
                  </select>
                  <img
                    src={chevrondown}
                    className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    alt="Chevron Down"
                  />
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
                  console.log("New category created");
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
          className="fixed inset-0 bg-black/50 bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setIsEditCategoryOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col gap-2.5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-4 md:px-6 pt-4 md:pt-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg md:text-xl font-bold font-['Urbanist'] text-text">
                  Edit Invoice
                </h2>
                <button
                  className="text-2xl font-bold cursor-pointer text-text hover:text-primary"
                  onClick={() => setIsEditCategoryOpen(false)}
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Invoice ID
                </label>
                <input
                  type="text"
                  placeholder="Enter Invoice ID"
                  defaultValue={categoryToEdit.invoiceId}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Created Date
                </label>
                <input
                  type="text"
                  placeholder="Select Date"
                  defaultValue={categoryToEdit.created}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Billed To
                </label>
                <input
                  type="text"
                  placeholder="Enter customer name"
                  defaultValue={categoryToEdit.billedTo}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  defaultValue={categoryToEdit.email}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Sub Total
                </label>
                <input
                  type="text"
                  placeholder="$0.00"
                  defaultValue={categoryToEdit.subTotal}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  TAX Rate
                </label>
                <input
                  type="text"
                  placeholder="10%"
                  defaultValue={categoryToEdit.taxRate}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  TAX Amount
                </label>
                <input
                  type="text"
                  placeholder="$0.00"
                  defaultValue={categoryToEdit.taxAmount}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Total
                </label>
                <input
                  type="text"
                  placeholder="$0.00"
                  defaultValue={categoryToEdit.total}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Amount Paid
                </label>
                <input
                  type="text"
                  placeholder="$0.00"
                  defaultValue={categoryToEdit.amountPaid}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Balance
                </label>
                <input
                  type="text"
                  placeholder="$0.00"
                  defaultValue={categoryToEdit.balance}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Invoice Status
                </label>
                <div className="relative">
                  <select
                    className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal appearance-none bg-white focus:outline-primary"
                    defaultValue={categoryToEdit.invoiceStatus}
                  >
                    <option value="" disabled>
                      Select Status
                    </option>
                    <option>Paid</option>
                    <option>Unpaid</option>
                    <option>Overdue</option>
                    <option>Cancelled</option>
                  </select>
                  <img
                    src={chevrondown}
                    className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    alt="Chevron Down"
                  />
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
                  console.log("Category updated:", categoryToEdit);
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

export default Invoice;
