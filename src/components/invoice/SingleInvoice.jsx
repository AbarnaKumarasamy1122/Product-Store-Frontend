import React, { useState } from "react";
import FilterBar from "../common/FilterBar";
import chevrondown from "/images/all-products/chevrondown.svg";
import arrowleft from "/images/all-products/arrowleft.svg";
import arrowright from "/images/all-products/arrowright.svg";
import dotscircle from "/images/stock/dotscircle.svg";
import externallink from "/images/stock/externallink.svg";
import dollar from "/images/orders/dollar.svg";
import fileplus from "/images/orders/fileplus.svg";
import bell from "/images/orders/bell.svg";
import envelope from "/images/orders/envelope.svg";
import chat from "/images/orders/chat.svg";
import download from "/images/orders/download.svg";
import box from "/images/stock/box.png";
import editblue from "/images/orders/editblue.svg";
import Navbar from "../navbar/Navbar";
import flags from "/images/orders/flags.svg";
import checkcircle from "/images/all-products/checkcircle.svg";
import house from "/images/orders/house.svg";
import TableField from "../common/TableField";

const SingleInvoice = () => {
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

  // Record Payment popup state
  const [isRecordPaymentOpen, setIsRecordPaymentOpen] = useState(false);
  const [selectedInvoiceForPayment, setSelectedInvoiceForPayment] =
    useState(null);

  // Invoice Preview popup state
  const [showInvoicePreview, setShowInvoicePreview] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  // Filter options
  const filterOptions = {
    Category: ["Electronics", "Clothing", "Food", "Furniture", "Toys"],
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

  const handleRowClick = (order, e) => {
    // Don't navigate if clicking on checkbox or action icons
    if (
      e.target.closest('input[type="checkbox"]') ||
      e.target.closest(".action-icons")
    ) {
      return;
    }

    // On mobile devices, show popup
    if (window.innerWidth < 768) {
      setMobileSelectedCategory(order);
      setShowMobileCategoryView(true);
    }
    // Removed navigation for larger screens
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
      width: "lg:w-32 md:w-28 w-24",
    },
    {
      key: "orderId",
      label: "Order ID",
      sortable: true,
      width: "lg:w-28 md:w-24 w-20",
    },
    {
      key: "created",
      label: "Created",
      sortable: true,
      width: "lg:w-56 md:w-48 w-40",
    },
    {
      key: "subTotal",
      label: "Sub Total",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-32 md:w-28 w-24",
    },
    {
      key: "taxRate",
      label: "TAX Rate",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-28 md:w-24 w-20",
    },
    {
      key: "taxAmount",
      label: "TAX Amount",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-32 md:w-28 w-24",
    },
    {
      key: "total",
      label: "Total",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-32 md:w-28 w-24",
    },
    {
      key: "amountPaid",
      label: "Amount Paid",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-36 md:w-32 w-28",
    },
    {
      key: "balance",
      label: "Balance",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-28 md:w-24 w-20",
    },
    {
      key: "invoiceStatus",
      label: "Invoice Status",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-40 md:w-36 w-32",
    },
    {
      key: "createdBy",
      label: "Created By",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-36 md:w-32 w-28",
    },
  ];

  // Sample invoice data
  const allTableData = [
    {
      no: 1,
      invoiceId: "#INV-1001",
      orderId: "#1523",
      created: "5 Nov 2023, 04:17 PM",
      subTotal: "$2,176.82",
      taxRate: "10%",
      taxAmount: "$217.68",
      total: "$2,394.50",
      amountPaid: "$2,100.00",
      balance: "$294.50",
      invoiceStatus: "Partial",
      createdBy: "John Doe",
    },
    {
      no: 2,
      invoiceId: "#INV-1002",
      orderId: "#1522",
      created: "4 Nov 2023, 02:30 PM",
      subTotal: "$1,681.82",
      taxRate: "10%",
      taxAmount: "$168.18",
      total: "$1,850.00",
      amountPaid: "$1,850.00",
      balance: "$0.00",
      invoiceStatus: "Paid",
      createdBy: "Jane Smith",
    },
    {
      no: 3,
      invoiceId: "#INV-1003",
      orderId: "#1521",
      created: "3 Nov 2023, 10:15 AM",
      subTotal: "$2,909.09",
      taxRate: "10%",
      taxAmount: "$290.91",
      total: "$3,200.00",
      amountPaid: "$1,500.00",
      balance: "$1,700.00",
      invoiceStatus: "Partial",
      createdBy: "Michael Brown",
    },
    {
      no: 4,
      invoiceId: "#INV-1004",
      orderId: "#1520",
      created: "2 Nov 2023, 03:45 PM",
      subTotal: "$1,318.18",
      taxRate: "10%",
      taxAmount: "$131.82",
      total: "$1,450.00",
      amountPaid: "$1,450.00",
      balance: "$0.00",
      invoiceStatus: "Paid",
      createdBy: "Sarah Johnson",
    },
    {
      no: 5,
      invoiceId: "#INV-1005",
      orderId: "#1519",
      created: "1 Nov 2023, 11:20 AM",
      subTotal: "$2,500.00",
      taxRate: "10%",
      taxAmount: "$250.00",
      total: "$2,750.00",
      amountPaid: "$0.00",
      balance: "$2,750.00",
      invoiceStatus: "Unpaid",
      createdBy: "David Wilson",
    },
    {
      no: 6,
      invoiceId: "#INV-1006",
      orderId: "#1518",
      created: "31 Oct 2023, 09:00 AM",
      subTotal: "$1,813.64",
      taxRate: "10%",
      taxAmount: "$181.36",
      total: "$1,995.00",
      amountPaid: "$1,995.00",
      balance: "$0.00",
      invoiceStatus: "Paid",
      createdBy: "Emily Davis",
    },
    {
      no: 7,
      invoiceId: "#INV-1007",
      orderId: "#1517",
      created: "30 Oct 2023, 01:30 PM",
      subTotal: "$3,750.00",
      taxRate: "10%",
      taxAmount: "$375.00",
      total: "$4,125.00",
      amountPaid: "$2,000.00",
      balance: "$2,125.00",
      invoiceStatus: "Partial",
      createdBy: "Robert Taylor",
    },
    {
      no: 8,
      invoiceId: "#INV-1008",
      orderId: "#1516",
      created: "29 Oct 2023, 08:15 AM",
      subTotal: "$2,345.45",
      taxRate: "10%",
      taxAmount: "$234.55",
      total: "$2,580.00",
      amountPaid: "$2,580.00",
      balance: "$0.00",
      invoiceStatus: "Paid",
      createdBy: "Lisa Anderson",
    },
  ];

  // Filter data based on search query
  const filteredData = allTableData.filter((item) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        item.invoiceId.toLowerCase().includes(query) ||
        item.orderId.toLowerCase().includes(query) ||
        item.invoiceStatus.toLowerCase().includes(query) ||
        item.createdBy.toLowerCase().includes(query)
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
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 md:w-16 md:h-16 shrink-0">
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                  <span className="text-white font-['Urbanist'] font-bold text-lg md:text-2xl">
                    MJ
                  </span>
                </div>
                <img
                  src={flags}
                  alt="Flag"
                  className="absolute -bottom-0.5 -right-0.5 w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-foreground"
                />
              </div>
              <div className="flex flex-col">
                <p className="text-text font-['Urbanist'] font-bold lg:text-xl md:text-lg text-base">
                  Michael Johnson
                </p>
                <p className="text-secondary font-['Urbanist'] font-normal lg:text-base md:text-sm text-xs">
                  +61 7782332214
                </p>
              </div>
            </div>
          </div>

          {/* Order Status Cards */}
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2 md:gap-4 self-stretch">
            {/* All Orders */}
            <div className="flex items-center p-2 md:p-3 h-20 md:h-22 rounded-xl md:rounded-2xl shadow-md">
              <div className="flex flex-col justify-between items-start flex-1 gap-1">
                <div className="flex px-1.5 md:px-2 py-0.5 md:py-1 content-center items-center gap-1 rounded-md bg-background">
                  <p className="text-primary text-xs md:text-base font-bold font-['Urbanist']">
                    All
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
                    New
                  </p>
                </div>
                <p className="text-text text-xs md:text-base font-normal font-['Urbanist']">
                  $3,250.00
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-1">
                <img
                  src={box}
                  className="w-7 h-7 md:w-9 md:h-9"
                  alt="New Orders"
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
                    Confirmed
                  </p>
                </div>
                <p className="text-text text-xs md:text-base font-normal font-['Urbanist']">
                  $5,680.50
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
                    Pending
                  </p>
                </div>
                <p className="text-text text-xs md:text-base font-normal font-['Urbanist']">
                  $2,145.75
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-1">
                <img
                  src={box}
                  className="w-7 h-7 md:w-9 md:h-9"
                  alt="Pending Orders"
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
                    Processing
                  </p>
                </div>
                <p className="text-text text-xs md:text-base font-normal font-['Urbanist']">
                  $1,895.25
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-1">
                <img
                  src={box}
                  className="w-7 h-7 md:w-9 md:h-9"
                  alt="Processing Orders"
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
                  alt="Delivered Orders"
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
              searchPlaceholder="Search Orders"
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
            minWidth="1800px"
            renderActions={(row) => (
              <>
                <div className="flex px-2 md:px-3 py-1 gap-0 content-end items-start flex-1 self-stretch action-icons">
                  <img
                    src={externallink}
                    alt="External Link Icon"
                    className="w-4 h-4 md:w-6 md:h-6 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedInvoice(row);
                      setShowInvoicePreview(true);
                    }}
                  />
                  <img
                    src={checkcircle}
                    alt="Check Circle Icon"
                    className="w-6 h-6 cursor-pointer"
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
                    <div className="w-48 py-3 bg-white rounded-2xl shadow-[0px_1px_3px_0px_rgba(166,175,195,0.40)] inline-flex flex-col justify-start items-start gap-2">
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
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedInvoiceForPayment(row);
                            setIsRecordPaymentOpen(true);
                            setOpenActionMenu(null);
                          }}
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
          className="fixed inset-0 flex items-center justify-center z-100 md:hidden p-4"
          onClick={handleCloseMobileCategoryView}
        >
          <div
            className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col gap-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-5 pt-5">
              <div className="flex justify-between items-center pb-3">
                <h2 className="text-base font-bold font-['Urbanist'] text-text">
                  All Invoice Table
                </h2>
                <button
                  className="text-2xl font-bold cursor-pointer text-text hover:text-primary"
                  onClick={handleCloseMobileCategoryView}
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-0">
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  Invoice ID
                </span>
                <span className="text-sm font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.invoiceId}
                </span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  Order ID
                </span>
                <span className="text-sm font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.orderId}
                </span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  Created
                </span>
                <span className="text-sm font-normal font-['Urbanist'] text-text text-right">
                  {mobileSelectedCategory.created}
                </span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  Sub Total
                </span>
                <span className="text-sm font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.subTotal}
                </span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  TAX Rate
                </span>
                <span className="text-sm font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.taxRate}
                </span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  Tax Amount
                </span>
                <span className="text-sm font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.taxAmount}
                </span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  Total
                </span>
                <span className="text-sm font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.total}
                </span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  Amount Paid
                </span>
                <span className="text-sm font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.amountPaid}
                </span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  Balance
                </span>
                <span className="text-sm font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.balance}
                </span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-border">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  Invoice Status
                </span>
                <span className="text-sm font-bold font-['Urbanist'] text-yellow-600">
                  {mobileSelectedCategory.invoiceStatus}
                </span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-border">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  Created By
                </span>
                <span className="text-sm font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.createdBy}
                </span>
              </div>

              {/* Action Icons Section */}
              <div className="flex justify-between items-center pt-4">
                <span className="text-sm font-normal font-['Urbanist'] text-text">
                  Action
                </span>
                <div className="flex items-center gap-0">
                  <img
                    src={externallink}
                    alt="External Link Icon"
                    className="w-6 h-6 cursor-pointer"
                  />
                  <img
                    src={checkcircle}
                    alt="Check Circle Icon"
                    className="w-6 h-6 cursor-pointer"
                  />
                  <img
                    src={editblue}
                    alt="Edit Icon"
                    className="w-6 h-6 cursor-pointer"
                  />
                  <img
                    src={dotscircle}
                    alt="More Actions"
                    className="w-6 h-6 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleActionMenu(mobileSelectedCategory.no);
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Action Menu for Dots Icon */}
            {openActionMenu === mobileSelectedCategory.no && (
              <div className="absolute right-5 bottom-5 z-50">
                <div className="w-48 py-3 bg-white rounded-2xl shadow-[0px_4px_16px_0px_rgba(0,0,0,0.15)] inline-flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch flex flex-col justify-start items-start">
                    <div
                      className="self-stretch px-4 py-2 bg-slate-100 inline-flex justify-start items-center gap-2.5 overflow-hidden cursor-pointer hover:bg-slate-200"
                      onClick={() =>
                        handleActionClick("Open", mobileSelectedCategory)
                      }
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
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedInvoiceForPayment(mobileSelectedCategory);
                        setIsRecordPaymentOpen(true);
                        setOpenActionMenu(null);
                        handleCloseMobileCategoryView();
                      }}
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
                      onClick={() =>
                        handleActionClick("Edit", mobileSelectedCategory)
                      }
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
                      onClick={() =>
                        handleActionClick("Edit", mobileSelectedCategory)
                      }
                    >
                      <div className="w-4 h-4 relative">
                        <img src={bell} className="w-4 h-4" alt="Bell Icon" />
                      </div>
                      <div className="flex-1 justify-start text-black text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                        Payment Reminder
                      </div>
                    </div>
                    <div
                      className="self-stretch px-4 py-2 bg-white inline-flex justify-start items-center gap-2.5 overflow-hidden cursor-pointer hover:bg-slate-100"
                      onClick={() =>
                        handleActionClick("Edit", mobileSelectedCategory)
                      }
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
                      onClick={() =>
                        handleActionClick("Edit", mobileSelectedCategory)
                      }
                    >
                      <div className="w-4 h-4 relative">
                        <img src={chat} className="w-4 h-4" alt="Chat Icon" />
                      </div>
                      <div className="flex-1 justify-start text-black text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                        Send WhatsApp
                      </div>
                    </div>

                    <div
                      className="self-stretch px-4 py-2 bg-white inline-flex justify-start items-center gap-2.5 overflow-hidden cursor-pointer hover:bg-slate-100"
                      onClick={() =>
                        handleActionClick("Edit", mobileSelectedCategory)
                      }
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
          </div>
        </div>
      )}

      {/* Add New Category Popup */}
      {isAddCategoryOpen && (
        <div
          className="fixed inset-0 bg-text/50 bg-opacity-20 flex items-center justify-center z-50 p-4"
          onClick={() => setIsAddCategoryOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col gap-2.5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-4 md:px-6 pt-4 md:pt-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg md:text-xl font-bold font-['Urbanist'] text-text">
                  Create Supplier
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
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Contact Person
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Phone
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 border border-border px-3 py-2 rounded-lg bg-white w-20">
                    <img
                      src="https://flagcdn.com/w40/au.png"
                      alt="AU"
                      className="w-5 h-4"
                    />
                    <img
                      src={chevrondown}
                      className="w-3 h-3"
                      alt="Chevron Down"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="+61"
                    className="flex-1 border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Mobile
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 border border-border px-3 py-2 rounded-lg bg-white w-20">
                    <img
                      src="https://flagcdn.com/w40/au.png"
                      alt="AU"
                      className="w-5 h-4"
                    />
                    <img
                      src={chevrondown}
                      className="w-3 h-3"
                      alt="Chevron Down"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="+61"
                    className="flex-1 border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                  />
                </div>
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Fax
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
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
                  placeholder="Placeholder"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Website
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column - Empty Space */}
              <div></div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Address
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Post Code
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  City
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Country
                </label>
                <div className="relative">
                  <select
                    className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal appearance-none bg-white focus:outline-primary"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Placeholder
                    </option>
                    <option>Australia</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>India</option>
                  </select>
                  <img
                    src={chevrondown}
                    className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    alt="Chevron Down"
                  />
                </div>
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  State
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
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
          className="fixed inset-0 bg-text/50 bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setIsEditCategoryOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col gap-2.5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-4 md:px-6 pt-4 md:pt-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg md:text-xl font-bold font-['Urbanist'] text-text">
                  Edit Supplier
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
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  defaultValue={categoryToEdit.company}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Contact Person
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  defaultValue={categoryToEdit.contactPerson}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Phone
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 border border-border px-3 py-2 rounded-lg bg-white w-20">
                    <img
                      src="https://flagcdn.com/w40/au.png"
                      alt="AU"
                      className="w-5 h-4"
                    />
                    <img
                      src={chevrondown}
                      className="w-3 h-3"
                      alt="Chevron Down"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="+61"
                    defaultValue={categoryToEdit.phone}
                    className="flex-1 border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Mobile
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 border border-border px-3 py-2 rounded-lg bg-white w-20">
                    <img
                      src="https://flagcdn.com/w40/au.png"
                      alt="AU"
                      className="w-5 h-4"
                    />
                    <img
                      src={chevrondown}
                      className="w-3 h-3"
                      alt="Chevron Down"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="+61"
                    defaultValue={categoryToEdit.mobile}
                    className="flex-1 border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                  />
                </div>
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Fax
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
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
                  placeholder="Placeholder"
                  defaultValue={categoryToEdit.email}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Website
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  defaultValue={categoryToEdit.website}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column - Empty Space */}
              <div></div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Address
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  defaultValue={categoryToEdit.address}
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Post Code
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  City
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  Country
                </label>
                <div className="relative">
                  <select
                    className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal appearance-none bg-white focus:outline-primary"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Placeholder
                    </option>
                    <option>Australia</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>India</option>
                  </select>
                  <img
                    src={chevrondown}
                    className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    alt="Chevron Down"
                  />
                </div>
              </div>

              {/* Left Column */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-normal font-['Urbanist'] text-text">
                  State
                </label>
                <input
                  type="text"
                  placeholder="Placeholder"
                  className="w-full border border-border px-3 py-2 rounded-lg font-['Urbanist'] text-sm font-normal bg-white focus:outline-primary"
                />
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

      {/* Record Payment Popup */}
      {isRecordPaymentOpen && selectedInvoiceForPayment && (
        <div
          className="fixed inset-0 flex items-center justify-center p-4"
          onClick={() => setIsRecordPaymentOpen(false)}
        >
          <div
            className="w-full lg:max-w-175 max-w-165 bg-white rounded-2xl shadow-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-5 border-b border-border">
              <h2 className="text-lg font-semibold font-['Urbanist'] text-text">
                Record Invoice Payment
              </h2>
              <button
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                onClick={() => setIsRecordPaymentOpen(false)}
              >
                <span className="text-2xl text-gray-600">&times;</span>
              </button>
            </div>

            {/* Content */}
            <div
              className="p-5 max-h-[calc(100vh-200px)] overflow-y-auto"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {/* Read-only Invoice Info */}
              <div className="space-y-3 mb-5">
                <div className="flex justify-between">
                  <span className="text-sm font-normal font-['Urbanist'] text-gray-600">
                    Invoice No
                  </span>
                  <span className="text-sm font-semibold font-['Urbanist'] text-text">
                    {selectedInvoiceForPayment.invoiceId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-normal font-['Urbanist'] text-gray-600">
                    Billed To
                  </span>
                  <span className="text-sm font-semibold font-['Urbanist'] text-text">
                    {selectedInvoiceForPayment.createdBy}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-normal font-['Urbanist'] text-gray-600">
                    Invoice Total
                  </span>
                  <span className="text-sm font-semibold font-['Urbanist'] text-text">
                    {selectedInvoiceForPayment.total}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-normal font-['Urbanist'] text-gray-600">
                    Available Credits
                  </span>
                  <span className="text-sm font-normal font-['Urbanist'] text-primary">
                    (Use Credit) $101
                  </span>
                </div>
              </div>

              {/* Input Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-normal font-['Urbanist'] text-text mb-2">
                    Amount Received (A)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      defaultValue="2950"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg font-['Urbanist'] text-sm focus:outline-none focus:border-primary"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                      AUS
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-normal font-['Urbanist'] text-text mb-2">
                    Transaction Charge (B)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      defaultValue="10"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg font-['Urbanist'] text-sm focus:outline-none focus:border-primary"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                      AUS
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-normal font-['Urbanist'] text-text mb-2">
                    Amount to Settle (A+B)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      defaultValue="2960"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg font-['Urbanist'] text-sm focus:outline-none focus:border-primary bg-gray-50"
                      readOnly
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                      AUS
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-normal font-['Urbanist'] text-text mb-2">
                    Payment Date
                  </label>
                  <input
                    type="date"
                    defaultValue="2024-12-15"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg font-['Urbanist'] text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-normal font-['Urbanist'] text-text mb-2">
                    Payment Method
                  </label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg font-['Urbanist'] text-sm focus:outline-none focus:border-primary appearance-none bg-white">
                    <option>Account Transfer</option>
                    <option>Cash</option>
                    <option>Credit Card</option>
                    <option>Debit Card</option>
                    <option>PayPal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-normal font-['Urbanist'] text-text mb-2">
                    Payment Account
                  </label>
                  <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg font-['Urbanist'] text-sm focus:outline-none focus:border-primary appearance-none bg-white">
                    <option>Select Payment Account</option>
                    <option>Bank Account 1</option>
                    <option>Bank Account 2</option>
                  </select>
                </div>
              </div>

              {/* Info Banner */}
              <div className="mt-5 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
                <span className="text-xs font-normal font-['Urbanist'] text-gray-700">
                  Enable Advanced Accounting to maintain Payment Ledgers{" "}
                  <a href="#" className="text-primary underline">
                    Go to Settings
                  </a>
                </span>
              </div>

              {/* Checkboxes */}
              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="notify-client"
                    className="w-4 h-4 mt-0.5 accent-primary cursor-pointer"
                  />
                  <label
                    htmlFor="notify-client"
                    className="text-sm font-normal font-['Urbanist'] text-text cursor-pointer"
                  >
                    Notify client about this payment
                  </label>
                </div>

                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="collect-testimonial"
                    className="w-4 h-4 mt-0.5 accent-primary cursor-pointer"
                  />
                  <label
                    htmlFor="collect-testimonial"
                    className="text-sm font-normal font-['Urbanist'] text-text cursor-pointer flex items-center gap-1"
                  >
                    Collect testimonial from this client
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-gray-400 text-xs text-gray-500">
                      i
                    </span>
                  </label>
                </div>
                <p className="text-xs font-normal font-['Urbanist'] text-gray-500 ml-6">
                  We will collect a testimonial on your behalf via an email.
                </p>
              </div>

              {/* Info Message */}
              <div className="mt-5 p-3 bg-blue-50 border border-blue-200 rounded-lg flex gap-2">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-blue-400 text-xs text-blue-500 shrink-0 mt-0.5">
                  i
                </span>
                <p className="text-xs font-normal font-['Urbanist'] text-gray-700">
                  This is not an online payment through Refrens. This is a
                  record of payment made by client to you directly.
                </p>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex justify-end gap-3 p-5 border-t border-border">
              <button
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-['Urbanist'] font-medium text-sm hover:bg-gray-50"
                onClick={() => setIsRecordPaymentOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-6 py-2 bg-primary text-white rounded-lg font-['Urbanist'] font-semibold text-sm hover:bg-primary-dark"
                onClick={() => {
                  console.log(
                    "Payment recorded for:",
                    selectedInvoiceForPayment,
                  );
                  setIsRecordPaymentOpen(false);
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Preview Popup */}
      {showInvoicePreview && selectedInvoice && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-100 rounded-2xl w-full max-w-150 max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Header */}
            <div className="sticky top-0 z-10 flex justify-between items-center p-6 bg-white border-gray-200 rounded-t-2xl">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold font-['Urbanist'] text-black">
                  Proforma Invoice
                </h2>
                <span className="px-2.5 py-1 bg-green-100 text-green-600 rounded text-xs font-semibold font-['Urbanist']">
                  Active
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-gray-100 p-1.5 rounded">
                  <img src={house} alt="Company Logo" className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-sm font-['Urbanist'] leading-tight">
                    GMB Window <span className="text-green-700">Coverings</span>
                  </h3>
                  <p className="bg-green-700 text-[10px] text-white px-1.5 py-0.5 rounded font-['Urbanist']">
                    Perfect solution for your window
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowInvoicePreview(false)}
                className="text-gray-400 hover:text-gray-600 ml-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Invoice Content */}
            <div className="p-6 space-y-4 bg-white">
              {/* Invoice Details */}
              <div className="space-y-2 text-sm font-['Urbanist']">
                <div className="flex justify-between">
                  <span className="text-gray-600">Invoice No #</span>
                  <span className="font-semibold text-black">
                    {selectedInvoice.invoiceId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date</span>
                  <span className="font-semibold text-black">Dec 13, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Due Date</span>
                  <span className="font-semibold text-black">Dec 28, 2024</span>
                </div>
              </div>

              {/* Billing Info */}
              <div className="grid grid-cols-2 gap-8 pt-4 font-['Urbanist']">
                <div>
                  <h4 className="font-bold mb-2 text-sm text-black">
                    Invoice Billed To
                  </h4>
                  <p className="font-semibold text-sm text-black">QTechy</p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    25 Feather Street, MOUNT MELLUM,
                    <br />
                    Queensland(QLD), 4550
                    <br />
                    Australia
                  </p>
                </div>
                <div>
                  <h4 className="font-bold mb-2 text-sm text-black">
                    Billed By
                  </h4>
                  <p className="font-semibold text-sm text-black">QTechy</p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    25 Feather Street, MOUNT MELLUM,
                    <br />
                    Queensland(QLD), 4550
                    <br />
                    Australia
                  </p>
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-gray-300 rounded overflow-hidden mt-4">
                <table className="w-full font-['Urbanist']">
                  <thead className="bg-black text-white">
                    <tr>
                      <th className="text-left px-3 py-2 text-xs font-semibold">
                        Item
                      </th>
                      <th className="text-center px-2 py-2 text-xs font-semibold">
                        QTY
                      </th>
                      <th className="text-center px-2 py-2 text-xs font-semibold">
                        Price
                      </th>
                      <th className="text-center px-2 py-2 text-xs font-semibold">
                        GST
                      </th>
                      <th className="text-center px-2 py-2 text-xs font-semibold">
                        Discount
                      </th>
                      <th className="text-right px-3 py-2 text-xs font-semibold">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {[1, 2, 3, 4].map((i) => (
                      <tr key={i} className="border-b border-gray-200">
                        <td className="px-3 py-2 text-xs text-black">
                          Product {i}
                        </td>
                        <td className="text-center px-2 py-2 text-xs text-black">
                          2
                        </td>
                        <td className="text-center px-2 py-2 text-xs text-black">
                          $150
                        </td>
                        <td className="text-center px-2 py-2 text-xs text-black">
                          10%
                        </td>
                        <td className="text-center px-2 py-2 text-xs text-black">
                          20%
                        </td>
                        <td className="text-right px-3 py-2 text-xs text-black">
                          $310
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Bank Details and Summary */}
              <div className="grid grid-cols-2 gap-8 pt-4 font-['Urbanist']">
                <div>
                  <h4 className="font-bold mb-3 text-sm text-black">
                    Bank account
                  </h4>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bank name</span>
                      <span className="font-medium text-black">
                        BANK OF INDIA
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bank's IFSC Code</span>
                      <span className="font-medium text-black">
                        BKID0001234
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Account number</span>
                      <span className="font-medium text-black">
                        XXXXXXXXXXXX9012
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bank city</span>
                      <span className="font-medium text-black">Chennai</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Bank's IFSC Code</span>
                      <div className="flex items-center gap-1">
                        <img src={flags} alt="India" className="w-4 h-3" />
                        <span className="font-medium text-black">India</span>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Address</span>
                      <span className="font-medium text-black text-right">
                        Tamil Nadu, India, 600001
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-1.5 text-xs pt-8">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold text-black">
                        {selectedInvoice.subTotal}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Reduction</span>
                      <span className="font-semibold text-red-500">
                        ($10.00)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Extra Charges</span>
                      <span className="font-semibold text-black">$5.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total GST</span>
                      <span className="font-semibold text-black">$30.00</span>
                    </div>
                    <div className="flex justify-between pt-2 mt-2 border-t border-dashed border-gray-300">
                      <span className="font-bold text-black">Total Amount</span>
                      <span className="font-bold text-black">
                        {selectedInvoice.total}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Amount Paid</span>
                      <span className="font-semibold text-black">
                        {selectedInvoice.amountPaid}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 mt-2 border-t border-dashed border-gray-300">
                      <span className="font-bold text-sm text-black">
                        Balance
                      </span>
                      <span className="font-bold text-sm text-black">
                        {selectedInvoice.balance}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleInvoice;
