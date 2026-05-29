import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/slices/authSlice";
import logo from "/images/all-products/logo.png";
import box from "/images/all-products/box.svg";
import users from "/images/all-products/users.svg";
import store from "/images/all-products/store.svg";
import file from "/images/all-products/file.svg";
import layers from "/images/all-products/layers.svg";
import cog from "/images/all-products/cog.svg";
import search from "/images/all-products/search.png";
import bell from "/images/all-products/bell.svg";
import userIcon from "/images/all-products/user.svg";
import arrowdown from "/images/all-products/arrowdown.svg";
import menu from "/images/all-products/menu.svg";
import logo1 from "/images/all-products/logo_1.png";
import usercheck from "/images/all-products/usercheck.svg";
import brand from "/images/all-products/brand.svg";
import listcheck from "/images/all-products/listcheck.svg";
import creditcard from "/images/all-products/creditcard.svg";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSettingsDropdownOpen, setIsSettingsDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/login");
  };

  const menuItems = [
    { id: "product", icon: box, label: "Product", path: "/allproducts" },
    { id: "stores", icon: users, label: "Stores", path: "/stores" },
    { id: "orders", icon: store, label: "Orders", path: "/orders" },
    { id: "invoice", icon: file, label: "Invoice", path: "/invoice" },
    { id: "stock", icon: layers, label: "Stock", path: "/stock" },
    { id: "setting", icon: cog, label: "Setting", path: "/setting" },
  ];

  const settingsDropdownItems = [
    {
      id: "suppliers",
      icon: usercheck,
      label: "Suppliers",
      path: "/suppliers",
    },
    { id: "brand", icon: brand, label: "Brand", path: "/brand" },
    { id: "category", icon: listcheck, label: "Category", path: "/category" },
    { id: "payment", icon: creditcard, label: "Payment", path: "/payment" },
  ];

  // Compute active menu based on current path
  const currentItem = menuItems.find((item) => item.path === location.pathname);
  const activeMenu = currentItem ? currentItem.id : "";

  const displayName = user?.username || user?.email?.split("@")[0] || "User";

  return (
    <div
      id="all-products-navbar"
      className="w-full bg-foreground rounded-b-2xl shadow-md flex items-center justify-start lg:px-2 xl:px-3 md:px-3 px-1 py-2 gap-2 lg:gap-2 xl:gap-3"
    >
      <div className="w-full flex flex-col lg:flex-row lg:items-center lg:gap-3 xl:gap-4">
        {/* Top Row - Logo, Stock (small), Search (small icon), Profile (small) */}
        <div className="w-full lg:w-auto flex flex-row items-center justify-between lg:justify-start shrink-0 gap-2">
          {/* Show logo on lg and md, hide on small */}
          <img
            src={logo}
            alt="Logo"
            className="hidden md:block lg:w-28 xl:w-37 lg:h-11 xl:h-14 md:w-32 md:h-14 shrink-0 aspect-[147/54.28]"
          />
          {/* Show logo1 only on small devices */}
          <img
            src={logo1}
            alt="Logo"
            className="block md:hidden w-8.5 h-8.5 shrink-0 aspect-[147/54.28]"
          />
          {/* Active menu item for small devices only */}
          <div
            className="flex px-2 py-1 items-center gap-2 flex-1 rounded-lg cursor-pointer shadow-md md:hidden bg-background"
            onClick={() => currentItem && navigate(currentItem.path)}
          >
            <img
              src={currentItem?.icon || box}
              className="w-4.5 h-4.5"
              alt={`${currentItem?.label || "Product"} Icon`}
            />
            <span className="font-['Urbanist'] font-semibold text-sm">
              {currentItem?.label || "Product"}
            </span>
          </div>

          {/* Search Bar - visible on md only, icon only on small, hidden on lg */}
          <div className="relative flex items-center gap-3 lg:hidden md:flex-1">
            <div className="md:hidden bg-background rounded-lg p-[6px_8px] flex items-center justify-center">
              <img src={search} alt="Search Icon" className="w-4 h-4" />
            </div>
            <img
              src={search}
              alt="Search Icon"
              className="hidden md:block w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              placeholder="Search"
              className="hidden md:flex pl-10 pr-4 p-2 items-center w-full rounded-md bg-background focus:outline-primary font-['Urbanist'] text-sm text-secondary font-normal"
            />
          </div>

          {/* Profile Section - visible on small/md, hidden on lg */}
          <div
            id="profile"
            className="flex lg:hidden w-auto items-center gap-2 md:gap-4 shrink-0"
          >
            <img
              src={store}
              className="w-6 h-6 shrink-0 cursor-pointer"
              alt="Store Icon"
              onClick={() => navigate("/cart")}
            />
            <img src={bell} className="w-6 h-6 shrink-0" alt="Bell Icon" />
            <div className="flex p-1 items-center justify-between rounded-xl bg-background">
              <div className="flex items-center gap-0 md:gap-1">
                <img src={userIcon} className="w-9 h-9" alt="User Icon" />
                <span className="hidden md:inline text-text font-['Urbanist'] font-normal text-xs">
                  Hello, Sam
                </span>
                <div className="flex items-center content-center px-1 py-0">
                  <img
                    src={arrowdown}
                    className="w-4 h-4"
                    alt="Arrow Down Icon"
                  />
                </div>
              </div>
            </div>
            {/* Hamburger Menu - visible only on small devices */}
            <img
              src={menu}
              className="w-6 h-6 cursor-pointer md:hidden"
              alt="Menu Icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            />
          </div>
        </div>

        {/* Menu Items - hidden on small, visible on md/lg */}
        <div
          id="menu-items"
          className={`${
            isMenuOpen ? "flex" : "hidden"
          } md:flex flex-col md:flex-row items-start md:justify-start lg:justify-start shrink-0 w-full md:w-full lg:w-auto mt-2 md:mt-2 lg:mt-0 gap-2 lg:gap-1`}
        >
          {menuItems.map((item) => (
            <div key={item.id} className="relative">
              <div
                id={`menu-items-${item.id}`}
                className={`flex px-1.5 lg:px-1.5 xl:px-2 py-1 items-center gap-1 lg:gap-1 xl:gap-2 rounded-lg cursor-pointer transition-colors ${
                  activeMenu === item.id
                    ? "text-primary bg-background"
                    : "text-text hover:bg-background"
                }`}
                onClick={() => {
                  if (item.id === "setting") {
                    setIsSettingsDropdownOpen(!isSettingsDropdownOpen);
                  } else {
                    navigate(item.path);
                    setIsMenuOpen(false);
                  }
                }}
              >
                <img
                  src={item.icon}
                  alt={`${item.label} Icon`}
                  className="lg:w-4.5 xl:w-6 lg:h-4.5 xl:h-6 md:w-5 md:h-5 w-5 h-5"
                />
                <span className="font-['Urbanist'] font-semibold lg:text-sm xl:text-base md:text-sm text-sm">
                  {item.label}
                </span>
              </div>

              {/* Settings Dropdown */}
              {item.id === "setting" && isSettingsDropdownOpen && (
                <div className="absolute left-0 top-full mt-1 z-50 bg-white rounded-lg shadow-lg py-2 whitespace-nowrap w-max">
                  {settingsDropdownItems.map((dropdownItem) => (
                    <div
                      key={dropdownItem.id}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-slate-100 cursor-pointer transition-colors"
                      onClick={() => {
                        navigate(dropdownItem.path);
                        setIsSettingsDropdownOpen(false);
                        setIsMenuOpen(false);
                      }}
                    >
                      <img
                        src={dropdownItem.icon}
                        alt={`${dropdownItem.label} Icon`}
                        className="w-5 h-5"
                      />
                      <span className="text-text font-['Urbanist'] font-normal text-sm">
                        {dropdownItem.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Search Bar - visible only on lg */}
        <div className="hidden lg:flex xl:flex 2xl:flex relative items-center flex-1 gap-2 xl:gap-3">
          <img
            src={search}
            alt="Search Icon"
            className="w-3.5 h-3.5 lg:w-3.5 lg:h-3.5 xl:w-4 xl:h-4 absolute left-2.5 xl:left-3 top-1/2 -translate-y-1/2"
          />
          <input
            type="text"
            placeholder="Search"
            className="flex pl-8 xl:pl-10 pr-3 xl:pr-4 p-1.5 xl:p-2 items-center w-full rounded-md bg-background focus:outline-primary font-['Urbanist'] lg:text-sm xl:text-base text-secondary font-normal"
          />
        </div>

        {/* Profile Section - visible only on lg */}
        <div
          id="profile-lg"
          className="hidden lg:flex w-auto items-center gap-2 xl:gap-4"
        >
          <img
            src={store}
            className="w-6 h-6 shrink-0 cursor-pointer"
            alt="Store Icon"
            onClick={() => navigate("/cart")}
          />
          <img src={bell} className="w-6 h-6 shrink-0" alt="Bell Icon" />
          <div className="relative flex p-1 items-center justify-between flex-1 rounded-xl bg-background">
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
            >
              <img
                src={userIcon}
                className="w-7 xl:w-9 h-7 xl:h-9"
                alt="User Icon"
              />
              <span className="text-text font-['Urbanist'] font-normal text-xs whitespace-nowrap">
                Hello, {displayName}
              </span>
              <div className="flex items-center content-center px-1 py-0">
                <img
                  src={arrowdown}
                  className="w-4 h-4"
                  alt="Arrow Down Icon"
                />
              </div>
            </div>
            {/* Profile Dropdown */}
            {isProfileDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg border border-border z-50">
                <div className="p-3 border-b border-border">
                  <p className="text-sm font-semibold font-['Urbanist'] text-text">
                    {user?.username || "User"}
                  </p>
                  <p className="text-xs font-['Urbanist'] text-secondary">
                    {user?.email || ""}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm font-['Urbanist'] text-red-600 hover:bg-red-50 rounded-b-lg"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
