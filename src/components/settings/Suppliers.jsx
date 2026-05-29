import React, { useState } from "react";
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
import trash from "/images/stock/trash.svg";
import Navbar from "../navbar/Navbar";
import TableField from "../common/TableField";

const Suppliers = () => {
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
      key: "company",
      label: "Company",
      sortable: true,
      width: "lg:w-56 md:w-48 w-40",
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <img
            src={row.image}
            alt={value}
            className="w-8 h-8 object-cover rounded-full"
          />
          <span>{value}</span>
        </div>
      ),
    },
    {
      key: "contactPerson",
      label: "Contact Person",
      sortable: true,
      width: "lg:w-48 md:w-40 w-32",
    },
    {
      key: "phone",
      label: "Phone",
      sortable: false,
      width: "lg:w-36 md:w-32 w-24",
    },
    {
      key: "mobile",
      label: "Mobile",
      sortable: true,
      width: "lg:w-36 md:w-32 w-24",
      hideOnMobile: true,
    },
    {
      key: "email",
      label: "Email",
      sortable: false,
      width: "lg:w-56 md:w-48 w-40",
      hideOnMobile: true,
    },
    {
      key: "website",
      label: "Website",
      sortable: true,
      width: "lg:w-48 md:w-40 w-32",
      hideOnMobile: true,
    },
    {
      key: "address",
      label: "Address",
      sortable: false,
      width: "lg:w-60 md:w-52 w-44",
      hideOnMobile: true,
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

  // Sample supplier data
  const allTableData = [
    {
      no: 1,
      company: "Pacific Type Pty Ltd",
      contactPerson: "Shiva Kajan",
      phone: "03 0986 7770",
      mobile: "04 586 7770",
      email: "shiva@gmail.com.au",
      website: "www.dfgho.com",
      address: "123 Main St, Melbourne",
      image: "/images/all-products/person.png",
      status: "Active",
    },
    {
      no: 2,
      company: "Global Trade Co",
      contactPerson: "John Smith",
      phone: "03 1234 5678",
      mobile: "04 987 6543",
      email: "john@globaltrade.com",
      website: "www.globaltrade.com",
      address: "456 Market St, Sydney",
      image: "/images/all-products/person.png",
      status: "Active",
    },
    {
      no: 3,
      company: "Metro Supplies Ltd",
      contactPerson: "Sarah Johnson",
      phone: "03 5555 4444",
      mobile: "04 321 9876",
      email: "sarah@metrosupplies.com",
      website: "www.metrosupplies.com",
      address: "789 Industrial Ave, Brisbane",
      image: "/images/all-products/person.png",
      status: "Inactive",
    },
    {
      no: 4,
      company: "Tech Solutions Inc",
      contactPerson: "Mike Chen",
      phone: "03 7777 8888",
      mobile: "04 555 1234",
      email: "mike@techsolutions.com",
      website: "www.techsolutions.com",
      address: "321 Tech Park, Perth",
      image: "/images/all-products/person.png",
      status: "Active",
    },
    {
      no: 5,
      company: "Quality Foods Pty",
      contactPerson: "Emma Wilson",
      phone: "03 9999 0000",
      mobile: "04 777 8888",
      email: "emma@qualityfoods.com",
      website: "www.qualityfoods.com",
      address: "555 Food Court, Adelaide",
      image: "/images/all-products/person.png",
      status: "Active",
    },
    {
      no: 6,
      company: "Express Logistics",
      contactPerson: "David Lee",
      phone: "03 2222 3333",
      mobile: "04 888 9999",
      email: "david@expresslogistics.com",
      website: "www.expresslogistics.com",
      address: "888 Warehouse Rd, Hobart",
      image: "/images/all-products/person.png",
      status: "Active",
    },
    {
      no: 7,
      company: "Prime Distributors",
      contactPerson: "Lisa Brown",
      phone: "03 4444 5555",
      mobile: "04 111 2222",
      email: "lisa@primedist.com",
      website: "www.primedist.com",
      address: "222 Distribution Center, Darwin",
      image: "/images/all-products/person.png",
      status: "Active",
    },
    {
      no: 8,
      company: "Elite Merchants",
      contactPerson: "Tom Anderson",
      phone: "03 6666 7777",
      mobile: "04 333 4444",
      email: "tom@elitemerchants.com",
      website: "www.elitemerchants.com",
      address: "999 Commerce St, Canberra",
      image: "/images/all-products/person.png",
      status: "Inactive",
    },
  ];

  // Filter data based on search query
  const filteredData = allTableData.filter((item) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        item.company.toLowerCase().includes(query) ||
        item.contactPerson.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.phone.toLowerCase().includes(query)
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
              Suppliers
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
                New Supplier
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
              searchPlaceholder="Search Suppliers"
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
            minWidth="1500px"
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
          className="fixed inset-0 bg-text/50 bg-opacity-50 flex items-center justify-center md:hidden p-4"
          onClick={handleCloseMobileCategoryView}
        >
          <div
            className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-background rounded-2xl flex flex-col gap-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-background rounded-t-2xl px-5 pt-5">
              <div className="flex justify-between items-center pb-3">
                <h2 className="text-sm font-bold font-['Urbanist'] text-text">
                  Supplier Details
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
                  Company:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.company}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Contact Person:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.contactPerson}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Phone:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.phone}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Mobile:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.mobile}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Email:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.email}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Website:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.website}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Address:
                </span>
                <span className="text-xs font-bold font-['Urbanist'] text-text">
                  {mobileSelectedCategory.address}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-normal font-['Urbanist'] text-text">
                  Image:
                </span>
                <img
                  src={mobileSelectedCategory.image}
                  alt={mobileSelectedCategory.company}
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

export default Suppliers;
