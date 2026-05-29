import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import plus from "/images/stock/plus.svg";
import FilterBar from "../common/FilterBar";
import chevrondown from "/images/all-products/chevrondown.svg";
import arrowleft from "/images/all-products/arrowleft.svg";
import arrowright from "/images/all-products/arrowright.svg";
import toggle from "/images/stock/toggle.svg";
import eye from "/images/stock/eye.svg";
import dotscircle from "/images/stock/dotscircle.svg";
import externallink from "/images/stock/externallink.svg";
import edit from "/images/stock/edit.svg";
import dollar from "/images/orders/dollar.svg";
import fileplus from "/images/orders/fileplus.svg";
import bell from "/images/orders/bell.svg";
import envelope from "/images/orders/envelope.svg";
import chat from "/images/orders/chat.svg";
import filetext from "/images/orders/filetext.svg";
import download from "/images/orders/download.svg";
import box from "/images/stock/box.png";
import file from "/images/orders/file.svg";
import dollarblue from "/images/orders/dollarblue.svg";
import editblue from "/images/orders/editblue.svg";
import Navbar from "../navbar/Navbar";
import TableField from "../common/TableField";

const Orders = () => {
  const navigate = useNavigate();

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

  const handleRowClick = (order, e) => {
    // Don't navigate if clicking on checkbox or action icons
    if (
      e.target.closest('input[type="checkbox"]') ||
      e.target.closest(".action-icons")
    ) {
      return;
    }

    // Navigate to single order page - remove # from orderId for URL
    const cleanOrderId = order.orderId.replace("#", "");
    navigate(`/orders/${cleanOrderId}`, { state: { order } });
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
      key: "orderId",
      label: "Order ID",
      sortable: true,
      width: "lg:w-28 md:w-24 w-20",
    },
    {
      key: "created",
      label: "Created",
      sortable: true,
      width: "lg:w-44 md:w-40 w-36",
    },
    {
      key: "customer",
      label: "Customer",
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
      key: "location",
      label: "Location",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-56 md:w-48 w-40",
    },
    {
      key: "productQty",
      label: "Product Qty",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-32 md:w-28 w-24",
    },
    {
      key: "totalAmount",
      label: "Total Amount",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-36 md:w-32 w-28",
    },
    {
      key: "taxRate",
      label: "TAX Rate",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-24 md:w-20 w-18",
    },
    {
      key: "taxAmount",
      label: "TAX Amount",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-32 md:w-28 w-24",
    },
    {
      key: "discounts",
      label: "Discounts",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-28 md:w-24 w-20",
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
      key: "dueDate",
      label: "Due Date",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-56 md:w-48 w-40",
    },
    {
      key: "dueAmount",
      label: "Due Amount",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-32 md:w-28 w-24",
    },
    {
      key: "paymentStatus",
      label: "Payment Status",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-40 md:w-36 w-32",
    },
    {
      key: "paymentMethod",
      label: "Payment Method",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-40 md:w-36 w-32",
    },
    {
      key: "invoiceEmail",
      label: "Invoice Email",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-36 md:w-32 w-28",
    },
    {
      key: "orderStatus",
      label: "Order Status",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-36 md:w-32 w-28",
    },
    {
      key: "lastUpdate",
      label: "Last Update",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-56 md:w-48 w-40",
    },
    {
      key: "deliveryDate",
      label: "Delivery Date",
      sortable: false,
      hideOnMobile: true,
      width: "lg:w-36 md:w-32 w-28",
    },
    {
      key: "status",
      label: "Status",
      sortable: false,
      width: "lg:w-24 md:w-20 w-16",
      hideOnMobile: true,
      render: () => (
        <img
          src={toggle}
          alt="Toggle"
          className="w-8 h-5 md:w-10 md:h-6 mx-auto"
        />
      ),
    },
  ];

  // Sample order data
  const allTableData = [
    {
      no: 1,
      orderId: "#1523",
      created: "5 Nov 2023, 04:17 PM",
      customer: "Michael Johnson",
      email: "michael.johnson@email.com",
      location: "0/24-36 Anglo St, Prahran VIC 3004",
      productQty: "v4",
      totalAmount: "$2,394.50",
      taxRate: "10%",
      taxAmount: "$217.68",
      discounts: "$27.88",
      amountPaid: "$12.00",
      balance: "$22.00",
      dueDate: "12 Dec 2023, 04:17 PM",
      dueAmount: "$2,199.82",
      paymentStatus: "18 Dec 2024, 04:17",
      paymentMethod: "Debit",
      invoiceEmail: "Email",
      orderStatus: "Pending",
      lastUpdate: "New",
      deliveryDate: "Delivered",
      status: "Active",
      image: "/images/all-products/person.png",
    },
    {
      no: 2,
      orderId: "#1522",
      created: "5 Nov 2023, 04:17 PM",
      customer: "Michael Johnson",
      email: "michael.johnson@email.com",
      location: "0/24-36 Anglo St, Prahran VIC 3004",
      productQty: "v4",
      totalAmount: "$2,394.50",
      taxRate: "10%",
      taxAmount: "$217.68",
      discounts: "$27.88",
      amountPaid: "$12.00",
      balance: "$22.00",
      dueDate: "12 Dec 2023, 04:17 PM",
      dueAmount: "$2,199.82",
      paymentStatus: "18 Dec 2024, 04:17",
      paymentMethod: "Debit",
      invoiceEmail: "Email",
      orderStatus: "Confirmed",
      lastUpdate: "New",
      deliveryDate: "Delivered",
      status: "Active",
      image: "/images/all-products/person.png",
    },
    {
      no: 3,
      orderId: "#1521",
      created: "4 Nov 2023, 02:30 PM",
      customer: "Sarah Williams",
      email: "sarah.williams@email.com",
      location: "15/78-92 Collins St, Melbourne VIC 3000",
      productQty: "v3",
      totalAmount: "$1,850.00",
      taxRate: "10%",
      taxAmount: "$168.18",
      discounts: "$20.00",
      amountPaid: "$15.00",
      balance: "$18.00",
      dueDate: "10 Dec 2023, 02:30 PM",
      dueAmount: "$1,646.82",
      paymentStatus: "16 Dec 2024, 02:30",
      paymentMethod: "Credit",
      invoiceEmail: "Email",
      orderStatus: "Processing",
      lastUpdate: "Updated",
      deliveryDate: "In Transit",
      status: "Active",
      image: "/images/all-products/person.png",
    },
    {
      no: 4,
      orderId: "#1520",
      created: "3 Nov 2023, 10:15 AM",
      customer: "David Brown",
      email: "david.brown@email.com",
      location: "22/45-67 George St, Sydney NSW 2000",
      productQty: "v5",
      totalAmount: "$3,200.00",
      taxRate: "10%",
      taxAmount: "$290.91",
      discounts: "$35.00",
      amountPaid: "$20.00",
      balance: "$30.00",
      dueDate: "15 Dec 2023, 10:15 AM",
      dueAmount: "$2,854.09",
      paymentStatus: "20 Dec 2024, 10:15",
      paymentMethod: "PayPal",
      invoiceEmail: "Email",
      orderStatus: "Shipped",
      lastUpdate: "New",
      deliveryDate: "Scheduled",
      status: "Active",
      image: "/images/all-products/person.png",
    },
    {
      no: 5,
      orderId: "#1519",
      created: "2 Nov 2023, 03:45 PM",
      customer: "Emma Wilson",
      email: "emma.wilson@email.com",
      location: "8/12-24 Queen St, Brisbane QLD 4000",
      productQty: "v2",
      totalAmount: "$1,450.00",
      taxRate: "10%",
      taxAmount: "$131.82",
      discounts: "$15.00",
      amountPaid: "$10.00",
      balance: "$14.00",
      dueDate: "8 Dec 2023, 03:45 PM",
      dueAmount: "$1,294.18",
      paymentStatus: "14 Dec 2024, 03:45",
      paymentMethod: "Cash",
      invoiceEmail: "Email",
      orderStatus: "Delivered",
      lastUpdate: "Completed",
      deliveryDate: "Delivered",
      status: "Active",
      image: "/images/all-products/person.png",
    },
    {
      no: 6,
      orderId: "#1518",
      created: "1 Nov 2023, 11:20 AM",
      customer: "James Taylor",
      email: "james.taylor@email.com",
      location: "33/56-78 Murray St, Perth WA 6000",
      productQty: "v4",
      totalAmount: "$2,750.00",
      taxRate: "10%",
      taxAmount: "$250.00",
      discounts: "$30.00",
      amountPaid: "$18.00",
      balance: "$25.00",
      dueDate: "13 Dec 2023, 11:20 AM",
      dueAmount: "$2,447.00",
      paymentStatus: "19 Dec 2024, 11:20",
      paymentMethod: "Credit",
      invoiceEmail: "Email",
      orderStatus: "Pending",
      lastUpdate: "New",
      deliveryDate: "Pending",
      status: "Inactive",
      image: "/images/all-products/person.png",
    },
    {
      no: 7,
      orderId: "#1517",
      created: "31 Oct 2023, 09:00 AM",
      customer: "Olivia Martinez",
      email: "olivia.martinez@email.com",
      location: "5/88-100 King William St, Adelaide SA 5000",
      productQty: "v3",
      totalAmount: "$1,995.00",
      taxRate: "10%",
      taxAmount: "$181.36",
      discounts: "$22.00",
      amountPaid: "$13.00",
      balance: "$20.00",
      dueDate: "9 Dec 2023, 09:00 AM",
      dueAmount: "$1,779.36",
      paymentStatus: "15 Dec 2024, 09:00",
      paymentMethod: "Debit",
      invoiceEmail: "Email",
      orderStatus: "Confirmed",
      lastUpdate: "Updated",
      deliveryDate: "In Transit",
      status: "Active",
      image: "/images/all-products/person.png",
    },
    {
      no: 8,
      orderId: "#1516",
      created: "30 Oct 2023, 01:30 PM",
      customer: "William Anderson",
      email: "william.anderson@email.com",
      location: "18/30-42 Elizabeth St, Melbourne VIC 3000",
      productQty: "v6",
      totalAmount: "$4,125.00",
      taxRate: "10%",
      taxAmount: "$375.00",
      discounts: "$45.00",
      amountPaid: "$25.00",
      balance: "$40.00",
      dueDate: "18 Dec 2023, 01:30 PM",
      dueAmount: "$3,740.00",
      paymentStatus: "22 Dec 2024, 01:30",
      paymentMethod: "PayPal",
      invoiceEmail: "Email",
      orderStatus: "Processing",
      lastUpdate: "New",
      deliveryDate: "Scheduled",
      status: "Active",
      image: "/images/all-products/person.png",
    },
  ];

  // Filter data based on search query
  const filteredData = allTableData.filter((item) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        item.orderId.toLowerCase().includes(query) ||
        item.customer.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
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
              Orders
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
                New Order
              </span>
            </button>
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
                            Update Order Status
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
                            Paayment Reminder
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
                              src={filetext}
                              className="w-4 h-4"
                              alt="File Text Icon"
                            />
                          </div>
                          <div className="flex-1 justify-start text-black text-base font-normal font-['Urbanist'] leading-6 tracking-tight">
                            Convert to Invoice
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
                  Order Details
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
                  Order ID:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.orderId}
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
                  Customer:
                </span>
                <div className="flex flex-col items-end">
                  <span className="text-xs font-bold font-['Urbanist'] text-text">
                    {mobileSelectedCategory.customer}
                  </span>
                  <span className="text-xs font-normal font-['Urbanist'] text-secondary">
                    {mobileSelectedCategory.email}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Location:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.location}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Product Qty:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.productQty}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Total Amount:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.totalAmount}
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
                  Discounts:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.discounts}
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
                  Due Date:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.dueDate}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Due Amount:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.dueAmount}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Payment Status:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.paymentStatus}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Payment Method:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Invoice Email:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.invoiceEmail}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Order Status:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.orderStatus}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Last Update:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.lastUpdate}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Delivery Date:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.deliveryDate}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Image:
                </span>
                <img
                  src={mobileSelectedCategory.image}
                  alt={mobileSelectedCategory.customer}
                  className="w-10 h-10 object-cover rounded-full"
                />
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Status:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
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
    </div>
  );
};

export default Orders;
