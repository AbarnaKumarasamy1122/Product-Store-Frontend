import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import TableField from "../common/TableField";
import FilterBar from "../common/FilterBar";
import arrowleft from "/images/all-products/arrowleft.svg";
import arrowright from "/images/all-products/arrowright.svg";
import dotscircle from "/images/stock/dotscircle.svg";
import externallink from "/images/stock/externallink.svg";
import dollarblue from "/images/orders/dollarblue.svg";
import editblue from "/images/orders/editblue.svg";
import file from "/images/orders/file.svg";
import box from "/images/stock/box.png";
import flags from "/images/orders/flags.svg";

const SingleStoresProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const customerData = location.state?.customer || {
    customerName: "Monica Tan",
    email: "mt.72s08o@exampl.com",
    mobile: "+91 9876543210",
    image: "/images/all-products/person.png",
    created: "17 Nov 2023, 04:17 PM",
    balance: "$4,82.00",
    orders: "(1) $3,644.00",
    invoices: "(1) $4,460.00",
    status: "Active",
  };

  const transactions = ["Status", "Send To", "Receive From", "Date Range"];

  // Filter states
  const [filters, setFilters] = useState({
    status: "all",
    sendto: "all",
    receivefrom: "all",
    daterange: "all",
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);

  // Search state
  const [searchQuery, setSearchQuery] = useState("");

  // Action menu state
  const [openActionMenu, setOpenActionMenu] = useState(null);

  // Modal state for mobile order details
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);

  const handleRowClick = (row) => {
    // Only show modal on mobile devices
    if (window.innerWidth < 768) {
      setSelectedOrder(row);
      setShowOrderModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowOrderModal(false);
    setSelectedOrder(null);
  };

  // Function to get initials from name
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Filter options
  const filterOptions = {
    Status: ["Active", "Inactive", "Pending", "Completed"],
    "Send To": ["Store A", "Store B", "Store C", "Store D", "Store E"],
    "Receive From": [
      "Warehouse 1",
      "Warehouse 2",
      "Warehouse 3",
      "Warehouse 4",
    ],
    "Date Range": [
      { label: "Today", value: "today" },
      { label: "Last 7 Days", value: "last7days" },
      { label: "Last 30 Days", value: "last30days" },
      { label: "Last 90 Days", value: "last90days" },
      { label: "This Year", value: "thisyear" },
    ],
  };

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({ ...prev, [filterName]: value }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      status: "all",
      sendto: "all",
      receivefrom: "all",
      daterange: "all",
    });
    setCurrentPage(1);
  };

  const handleToggleActionMenu = (orderId) => {
    setOpenActionMenu(openActionMenu === orderId ? null : orderId);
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
            className="w-4 h-4 md:w-5 md:h-5 cursor-pointer accent-primary"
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
      hideOnMobile: true,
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
      width: "lg:w-28 md:w-24 w-20",
    },
    {
      key: "dueDate",
      label: "Due Date",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-56 md:w-48 w-44",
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
      render: (value) => (
        <span
          className={`px-2 py-1 rounded text-xs ${
            value === "Pending"
              ? "bg-yellow-100 text-yellow-700"
              : value === "Confirmed"
                ? "bg-blue-100 text-blue-700"
                : value === "Processing"
                  ? "bg-purple-100 text-purple-700"
                  : value === "Delivered"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: "lastUpdate",
      label: "Last Update",
      sortable: true,
      hideOnMobile: true,
      width: "lg:w-44 md:w-40 w-36",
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
      hideOnMobile: true,
      width: "lg:w-24 md:w-20 w-16",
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

  // Sample order data for this customer
  const allTableData = [
    {
      no: 1,
      orderId: "#4553",
      created: "9 Dec 2023, 04:17 PM",
      customer: "Michael Johnson",
      email: "michael.johnson@email.com",
      location: "0/24-38 Waple St, Brisbane QLD 4000",
      productQty: "45",
      totalAmount: "$3,245.45",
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
      orderId: "#4553",
      created: "9 Dec 2023, 04:17 PM",
      customer: "Michael Johnson",
      email: "john@example.com",
      location: "0/24-38 Waple St, Brisbane QLD 4000",
      productQty: "45",
      totalAmount: "$3,245.45",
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
      orderId: "#4553",
      created: "9 Dec 2023, 04:17 PM",
      customer: "Michael Johnson",
      email: "john@example.com",
      location: "0/24-38 Waple St, Brisbane QLD 4000",
      productQty: "45",
      totalAmount: "$3,245.45",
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
      orderStatus: "Processing",
      lastUpdate: "New",
      deliveryDate: "Delivered",
      status: "Active",
      image: "/images/all-products/person.png",
    },
    {
      no: 4,
      orderId: "#4553",
      created: "9 Dec 2023, 04:17 PM",
      customer: "Michael Johnson",
      email: "john@example.com",
      location: "0/24-38 Waple St, Brisbane QLD 4000",
      productQty: "45",
      totalAmount: "$3,245.45",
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
      orderStatus: "Delivered",
      lastUpdate: "New",
      deliveryDate: "Delivered",
      status: "Active",
      image: "/images/all-products/person.png",
    },
    {
      no: 5,
      orderId: "#4553",
      created: "9 Dec 2023, 04:17 PM",
      customer: "Michael Johnson",
      email: "john@example.com",
      location: "0/24-38 Waple St, Brisbane QLD 4000",
      productQty: "45",
      totalAmount: "$3,245.45",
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
      orderStatus: "Cancelled",
      lastUpdate: "New",
      deliveryDate: "Delivered",
      status: "Inactive",
      image: "/images/all-products/person.png",
    },
  ];

  // Filter data based on search query and filters
  const filteredData = allTableData.filter((item) => {
    // Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        item.orderId.toLowerCase().includes(query) ||
        item.customer.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.status !== "all" && item.status !== filters.status) {
      return false;
    }

    // Send To filter (using location as proxy)
    if (filters.sendto !== "all" && !item.location.includes(filters.sendto)) {
      return false;
    }

    // Receive From filter (using customer as proxy)
    if (
      filters.receivefrom !== "all" &&
      !item.customer.includes(filters.receivefrom)
    ) {
      return false;
    }

    // Date Range filter
    if (filters.daterange !== "all") {
      const itemDate = new Date(item.created);
      const today = new Date();

      switch (filters.daterange) {
        case "today": {
          const isToday = itemDate.toDateString() === today.toDateString();
          if (!isToday) return false;
          break;
        }
        case "last7days": {
          const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
          if (itemDate < weekAgo) return false;
          break;
        }
        case "last30days": {
          const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
          if (itemDate < monthAgo) return false;
          break;
        }
        case "last90days": {
          const quarterAgo = new Date(
            today.getTime() - 90 * 24 * 60 * 60 * 1000,
          );
          if (itemDate < quarterAgo) return false;
          break;
        }
        case "thisyear":
          if (itemDate.getFullYear() !== today.getFullYear()) return false;
          break;
      }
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
    <div className="w-full bg-foreground min-h-screen">
      <Navbar />

      {/* Main Container */}
      <div className="w-full flex flex-col md:flex-row gap-3 md:gap-4 mt-1 md:mt-2 lg:mt-3 lg:px-6 md:px-5 px-2 max-w-630 mx-auto">
        {/* Left Sidebar - Profile (shows last on mobile, left on md/lg) */}
        <div className="w-full md:w-80 xl:w-96 shrink-0 order-3 md:order-1 min-w-0">
          <div className="bg-foreground rounded-xl md:rounded-2xl p-3 md:p-4 lg:p-5 md:sticky md:top-20">
            {/* Profile Header */}
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-text flex items-center justify-center">
                  <span className="text-foreground font-['Urbanist'] font-bold text-xl md:text-2xl">
                    {getInitials(customerData.customerName)}
                  </span>
                  <img
                    src={flags}
                    alt="Flag"
                    className="absolute -bottom-0.5 -right-0.5 w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-foreground"
                  />
                </div>
                <div className="flex flex-col">
                  <h2 className="text-text font-['Urbanist'] font-bold text-lg md:text-xl">
                    {customerData.customerName}
                  </h2>
                  <p className="text-secondary font-['Urbanist'] text-sm md:text-base">
                    {customerData.mobile}
                  </p>
                </div>
              </div>
              <button
                className="text-primary text-sm hover:cursor-pointer shrink-0"
                onClick={() =>
                  navigate(`/stores/${customerData.no || 1}/edit`, {
                    state: { customer: customerData },
                  })
                }
              >
                Edit
              </button>
            </div>

            {/* Business Information Section */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-text font-['Urbanist'] font-bold text-lg md:text-xl">
                  Business Information
                </h3>
              </div>

              {/* Business Details */}
              <div className="space-y-3">
                <div className="p-1 bg-background">
                  <h4 className="text-text font-['Urbanist'] font-bold lg:text-lg md:text-base text-sm mb-2">
                    Business Details
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Business name:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        Monica
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Trading name:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        Fernando
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        ABN number:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        95 093 913 321
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        ACN number:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        24/12/1985
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Business Industry:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        monica.tan@example.com
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Mobile number:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        +91 9876543210
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Subxciliary:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        +91 9876543210
                      </span>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="pt-3 p-1 bg-background">
                  <h4 className="text-text font-['Urbanist'] font-bold lg:text-lg md:text-base text-sm mb-2">
                    Address
                  </h4>
                  <h5 className="text-text font-['Urbanist'] font-bold lg:text-lg md:text-base text-sm mb-2">
                    Billing Address
                  </h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Address:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        Tamil Nadu, India, 600001
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Receiver's country:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        India
                      </span>
                    </div>
                    <h5 className="text-text font-['Urbanist'] font-bold lg:text-lg md:text-base text-sm mb-2">
                      Postal Address
                    </h5>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Address:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        Tamil Nadu, India, 600001
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Receiver's country:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        India
                      </span>
                    </div>
                  </div>
                </div>

                {/* Business Contact Details */}
                <div className="pt-3 p-1 bg-background">
                  <h4 className="text-text font-['Urbanist'] font-bold lg:text-lg md:text-base text-sm mb-2">
                    Business Contact Details
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Website:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] break-all text-right">
                        pacificmart.com
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Email:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] break-all text-right">
                        pacificmart@example.com
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Phone:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        +91 9876543210
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Fax:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        +91 9876543210
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Facebook:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        PacificMart
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        LinkedIn:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        PacificMart
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        X(Twitter):
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        PacificMart
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-secondary shrink-0 lg:text-base md:text-sm text-xs font-normal font-['Urbanist']">
                        Instagram:
                      </span>
                      <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                        PacificMart
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content Area - Summary Boxes and Table (shows first on mobile, right on md/lg) */}
        <div className="flex-1 order-1 md:order-2 min-w-0">
          {/* Summary Boxes */}
          <div className="flex gap-4 mb-3 md:mb-4">
            {/* Total Orders */}
            <div className="flex items-center p-3 md:p-4 rounded-xl md:rounded-2xl bg-foreground shadow-md lg:w-75 w-45 md:w-50">
              <div className="flex flex-col justify-between items-start flex-1 gap-2">
                <div className="flex px-2 md:px-3 py-1 md:py-1.5 content-center items-center gap-1 rounded-md bg-background">
                  <p className="text-primary text-sm md:text-base font-bold font-['Urbanist']">
                    Total Orders
                  </p>
                </div>
                <p className="text-text text-sm md:text-base font-normal font-['Urbanist']">
                  $15,851.93
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-2">
                <img
                  src={box}
                  className="w-10 h-10 md:w-12 md:h-12"
                  alt="Total Orders"
                />
                <p className="text-text text-right text-2xl md:text-3xl font-bold font-['Urbanist']">
                  250
                </p>
              </div>
            </div>

            {/* Total Invoices */}
            <div className="flex items-center p-3 md:p-4 rounded-xl md:rounded-2xl bg-foreground shadow-md lg:w-75 w-45 md:w-50">
              <div className="flex flex-col justify-between items-start flex-1 gap-2">
                <div className="flex px-2 md:px-3 py-1 md:py-1.5 content-center items-center gap-1 rounded-md bg-background">
                  <p className="text-accent text-sm md:text-base font-bold font-['Urbanist']">
                    Total Invoices
                  </p>
                </div>
                <p className="text-text text-sm md:text-base font-normal font-['Urbanist']">
                  $3,250.00
                </p>
              </div>
              <div className="flex flex-col justify-between items-end flex-1 gap-2">
                <img
                  src={box}
                  className="w-10 h-10 md:w-12 md:h-12"
                  alt="Total Invoices"
                />
                <p className="text-text text-right text-2xl md:text-3xl font-bold font-['Urbanist']">
                  45
                </p>
              </div>
            </div>
          </div>

          {/* Send Money from Store Header */}
          <div className="bg-foreground rounded-xl md:rounded-2xl p-3 md:p-4 mb-3 md:mb-4">
            <h2 className="text-text font-['Urbanist'] font-bold text-lg md:text-xl lg:text-2xl">
              Send Money from Store
            </h2>
          </div>

          {/* Table Section */}
          <div className="bg-foreground rounded-xl md:rounded-2xl p-2 md:p-3 overflow-hidden">
            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              searchPlaceholder="Search Transactions"
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              filterLabels={transactions}
              filterOptions={filterOptions}
              embedded={true}
            />

            {/* Table */}
            <TableField
              columns={tableColumns}
              data={tableData}
              minWidth="1600px"
              onRowClick={handleRowClick}
              renderActions={(row) => (
                <>
                  <div className="flex px-2 md:px-3 py-1 gap-0 items-center">
                    <img
                      src={externallink}
                      alt="External"
                      className="w-4 h-4 md:w-6 md:h-6 cursor-pointer"
                    />
                    <img
                      src={file}
                      alt="File"
                      className="w-4 h-4 md:w-6 md:h-6 cursor-pointer"
                    />
                    <img
                      src={dollarblue}
                      alt="Dollar"
                      className="w-4 h-4 md:w-6 md:h-6 cursor-pointer"
                    />
                    <img
                      src={editblue}
                      alt="Edit"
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
                      <div className="w-48 py-3 bg-white rounded-2xl shadow-lg">
                        <div className="px-4 py-2 hover:bg-slate-100 cursor-pointer">
                          Open
                        </div>
                        <div className="px-4 py-2 hover:bg-slate-100 cursor-pointer">
                          Edit
                        </div>
                        <div className="px-4 py-2 hover:bg-slate-100 cursor-pointer text-red-600">
                          Delete
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            />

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
          </div>
        </div>
      </div>

      {/* Mobile Order Details Modal */}
      {showOrderModal && selectedOrder && (
        <div className="fixed inset-0 bg-text/50 bg-opacity-50 z-50 flex items-center justify-center p-4 md:hidden">
          <div className="bg-white rounded-2xl w-full max-w-sm max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-text font-['Urbanist'] font-bold text-lg">
                Order
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
              >
                ×
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Order ID
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-semibold">
                  {selectedOrder.orderId}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Created
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-normal text-right">
                  {selectedOrder.created}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Customer
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-normal text-right">
                  {selectedOrder.customer}
                </span>
              </div>

              <div className="flex justify-between items-start">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Location
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-normal text-right max-w-50">
                  {selectedOrder.location}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Product Qty.
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-normal">
                  {selectedOrder.productQty}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Total amount
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-bold">
                  {selectedOrder.totalAmount}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  TAX Rate
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-normal">
                  {selectedOrder.taxRate}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Tax Amount
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-bold">
                  {selectedOrder.taxAmount}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Discounts
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-normal">
                  {selectedOrder.discounts}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Amount Paid
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-normal">
                  {selectedOrder.amountPaid}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Balance
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-bold">
                  {selectedOrder.balance}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Due Date
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-normal text-right">
                  {selectedOrder.dueDate}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Due Amount
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-bold">
                  {selectedOrder.dueAmount}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Payment Status
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-bold">
                  Paid
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Payment Method
                </span>
                <span className="text-green-600 text-sm font-['Urbanist'] font-bold">
                  {selectedOrder.paymentMethod}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Invoice Email
                </span>
                <span className="text-green-600 text-sm font-['Urbanist'] font-bold">
                  {selectedOrder.invoiceEmail}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Order Status
                </span>
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    selectedOrder.orderStatus === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : selectedOrder.orderStatus === "Confirmed"
                        ? "bg-blue-100 text-blue-700"
                        : selectedOrder.orderStatus === "Processing"
                          ? "bg-purple-100 text-purple-700"
                          : selectedOrder.orderStatus === "Delivered"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                  }`}
                >
                  {selectedOrder.orderStatus}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Last Update
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-normal text-right">
                  {selectedOrder.lastUpdate}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Delivery Date
                </span>
                <span className="text-text text-sm font-['Urbanist'] font-normal text-right">
                  {selectedOrder.deliveryDate}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-secondary text-sm font-['Urbanist']">
                  Status
                </span>
                <span className="text-green-600 text-sm font-['Urbanist'] font-bold">
                  {selectedOrder.deliveryDate}
                </span>
              </div>

              {/* Action Icons */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <span className="text-secondary text-sm font-['Urbanist'] block mb-2">
                  Action
                </span>
                <div className="flex gap-0">
                  <img
                    src={externallink}
                    alt="External"
                    className="w-6 h-6 cursor-pointer"
                  />
                  <img
                    src={file}
                    alt="File"
                    className="w-6 h-6 cursor-pointer"
                  />
                  <img
                    src={dollarblue}
                    alt="Dollar"
                    className="w-6 h-6 cursor-pointer"
                  />
                  <img
                    src={editblue}
                    alt="Edit"
                    className="w-6 h-6 cursor-pointer"
                  />
                  <img
                    src={dotscircle}
                    alt="Dots Circle"
                    className="w-6 h-6 cursor-pointer"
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

export default SingleStoresProfile;
