import Navbar from "../navbar/Navbar";
import arrowleftcircle from "/images/all-products/arrowleftcircle.svg";
import editblue from "/images/orders/editblue.svg";
import trash from "/images/orders/trash.svg";
import flag from "/images/orders/flag.svg";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Cart = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const userCartKey = user?.email ? `cart_${user.email}` : "cart_guest";
  const [cartItems, setCartItems] = useState([]);

  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [showStoreForm, setShowStoreForm] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [showOrderConfirmModal, setShowOrderConfirmModal] = useState(false);

  // Load cart items from sessionStorage on component mount
  useEffect(() => {
    const loadCart = () => {
      const savedCart = JSON.parse(sessionStorage.getItem(userCartKey) || "[]");
      setCartItems(savedCart);
    };
    loadCart();
    window.addEventListener("storage", loadCart);
    return () => window.removeEventListener("storage", loadCart);
  }, [userCartKey]);

  const updateQuantity = (id, increment) => {
    const updatedItems = cartItems.map((item) =>
      item.id === id
        ? { ...item, qty: Math.max(1, item.qty + increment) }
        : item,
    );
    setCartItems(updatedItems);
    sessionStorage.setItem(userCartKey, JSON.stringify(updatedItems));
  };

  const removeItem = (id) => {
    const updatedItems = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedItems);
    sessionStorage.setItem(userCartKey, JSON.stringify(updatedItems));
  };

  const handleDeleteClick = (item) => {
    setItemToDelete(item);
    setShowConfirmModal(true);
  };

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      removeItem(itemToDelete.id);
      setShowConfirmModal(false);
      setItemToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setShowConfirmModal(false);
    setItemToDelete(null);
  };

  // Calculate subtotal based on selection
  const subtotal = (selectedItems.length > 0
    ? cartItems.filter((item) => selectedItems.includes(item.id))
    : cartItems
  ).reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = 0.0;
  const totalPrice = subtotal + gst;

  return (
    <div id="cart-page" className="w-full min-h-screen bg-background">
      <Navbar />

      <div className="max-w-full  mx-auto lg:px-6 md:px-5 px-2 mt-1 md:mt-2 lg:mt-3">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Side - Your Cart or Store Details Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md lg:p-6 md:p-4 p-2">
              <h2 className="lg:text-2xl md:text-xl text-lg font-bold font-['Urbanist'] mb-6 flex items-center gap-2">
                <img
                  src={arrowleftcircle}
                  alt="Back"
                  className="w-6 h-6 cursor-pointer"
                  onClick={() =>
                    showStoreForm
                      ? setShowStoreForm(false)
                      : navigate("/allproducts")
                  }
                />
                {showStoreForm ? "Store Details" : "Your Cart"}
              </h2>

              {!showStoreForm ? (
                // Cart Items
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-2 md:gap-4 p-4 sm:p-2 border rounded-2xl border-border last:border-b-0"
                    >
                      {/* Checkbox */}
                      <input
                        type="checkbox"
                        className="w-4 h-4 md:w-5 md:h-5 mt-1 text-primary accent-primary rounded border-border cursor-pointer shrink-0"
                        checked={selectedItems.length === 0 ? true : selectedItems.includes(item.id)}
                        onChange={() => {
                          if (selectedItems.includes(item.id)) {
                            setSelectedItems(selectedItems.filter((id) => id !== item.id));
                          } else {
                            setSelectedItems([...selectedItems, item.id]);
                          }
                        }}
                      />

                      {/* Product Image */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="lg:w-32 lg:h-32 md:w-27 md:h-27 w-15 h-15 object-cover rounded-lg bg-gray-50"
                      />

                      {/* Product Details */}
                      <div className="flex-1">
                        <h3 className="font-bold font-['Urbanist'] lg:text-base md:text-sm text-xs">
                          {item.name}
                        </h3>
                        <p className="lg:text-sm text-xs text-text font-['Urbanist']">
                          {item.description}
                        </p>
                        <p className="lg:text-sm text-xs text-text font-['Urbanist'] mt-1">
                          Qty
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-6 h-6 flex items-center justify-center border border-border rounded-l hover:bg-background"
                          >
                            -
                          </button>
                          <span className="w-8 h-6 flex items-center justify-center border-t border-b border-border font-['Urbanist']">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-6 h-6 flex items-center justify-center border border-border rounded-r hover:bg-background"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Price and Actions */}
                      <div className="flex flex-col items-end gap-3">
                        {/* Price and Edit Icon Row */}
                        <div className="flex items-center gap-2">
                          <span className="font-bold font-['Urbanist'] lg:text-xl md:text-lg text-base">
                            ${item.price.toFixed(2)}
                          </span>

                          {/* Edit Icon */}
                          <button
                            className="p-2 hover:bg-gray-50 rounded-lg"
                            onClick={() => {
                              sessionStorage.setItem("editCartItemIndex", cartItems.findIndex((ci) => ci.id === item.id));
                              navigate("/allproducts");
                            }}
                            title="Replace this product"
                          >
                            <img
                              src={editblue}
                              alt="Edit"
                              className="lg:w-6 lg:h-6 w-4 h-4"
                            />
                          </button>
                        </div>

                        {/* Subtotal and Delete Icon Row */}
                        <div className="flex items-center gap-2">
                          <div className="text-right">
                            <p className="text-xs text-gray-400 font-['Urbanist']">
                              Subtotal
                            </p>
                            <p className="font-bold font-['Urbanist']">
                              ${(item.price * item.qty).toFixed(2)}
                            </p>
                          </div>

                          {/* Delete Icon */}
                          <button
                            onClick={() => handleDeleteClick(item)}
                            className="p-2 hover:bg-red-50 rounded-lg"
                          >
                            <img
                              src={trash}
                              alt="Delete"
                              className="lg:w-6 lg:h-6 w-4 h-4"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // Store Details Form
                <div className="space-y-6">
                  {/* Business Details Section */}
                  <div className="bg-background p-4 md:p-6 rounded-2xl">
                    <h3 className="lg:text-xl md:text-lg text-base font-bold font-['Urbanist'] mb-4">
                      Business Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-foreground p-4 rounded-lg">
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          Business Name
                        </label>
                        <input
                          type="text"
                          placeholder="Placeholder"
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                        />
                      </div>
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          Trading name
                        </label>
                        <input
                          type="text"
                          placeholder="Placeholder"
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                        />
                      </div>
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          ABN Number
                        </label>
                        <input
                          type="text"
                          placeholder="Placeholder"
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                        />
                      </div>
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          ICN number
                        </label>
                        <input
                          type="text"
                          placeholder="Placeholder"
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                        />
                      </div>
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          Business Industry
                        </label>
                        <input
                          type="text"
                          placeholder="Placeholder"
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                        />
                      </div>
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          Mobile Number
                        </label>
                        <div className="relative">
                          <img
                            src={flag}
                            alt="Flag"
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                          />
                          <input
                            type="text"
                            placeholder="Placeholder"
                            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          Business Age
                        </label>
                        <input
                          type="text"
                          placeholder="Placeholder"
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Business Contact Details Section */}
                  <div className="bg-background p-4 md:p-6 rounded-2xl">
                    <h3 className="text-lg font-bold font-['Urbanist'] mb-4">
                      Business Contact Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-foreground p-4 rounded-lg">
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          Website
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Placeholder"
                            className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          Email
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="email"
                            placeholder="Placeholder"
                            className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          Phone
                        </label>
                        <div className="relative">
                          <img
                            src={flag}
                            alt="Flag"
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                          />
                          <input
                            type="text"
                            placeholder="+61"
                            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          Fax
                        </label>
                        <div className="relative">
                          <img
                            src={flag}
                            alt="Flag"
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                          />
                          <input
                            type="text"
                            placeholder="+61"
                            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Address Section */}
                  <div className="bg-background p-4 md:p-6 rounded-2xl">
                    <h3 className="text-lg font-bold font-['Urbanist'] mb-4">
                      Address
                    </h3>
                    <h4 className="text-base font-semibold font-['Urbanist'] mb-3">
                      Billing Address
                    </h4>
                    <div className="grid grid-cols-1 gap-4 bg-foreground p-4 rounded-lg mb-6">
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          Address
                        </label>
                        <input
                          type="text"
                          placeholder="Placeholder"
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                            City
                          </label>
                          <input
                            type="text"
                            placeholder="Placeholder"
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                          />
                        </div>
                        <div>
                          <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                            Post Code
                          </label>
                          <input
                            type="text"
                            placeholder="Placeholder"
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                            State
                          </label>
                          <input
                            type="text"
                            placeholder="Placeholder"
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                          />
                        </div>
                        <div>
                          <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                            Country
                          </label>
                          <select className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent">
                            <option>Placeholder</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Delivery Address Section */}
                    <h4 className="text-base font-semibold font-['Urbanist'] mb-3">
                      Delivery Address
                    </h4>
                    <div className="grid grid-cols-1 gap-4 bg-foreground p-4 rounded-lg">
                      <div>
                        <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                          Address
                        </label>
                        <input
                          type="text"
                          placeholder="Placeholder"
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                            City
                          </label>
                          <input
                            type="text"
                            placeholder="Placeholder"
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                          />
                        </div>
                        <div>
                          <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                            Post Code
                          </label>
                          <input
                            type="text"
                            placeholder="Placeholder"
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                            State
                          </label>
                          <input
                            type="text"
                            placeholder="Placeholder"
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent"
                          />
                        </div>
                        <div>
                          <label className="block lg:text-base md:text-sm text-xs font-['Urbanist'] mb-2">
                            Country
                          </label>
                          <select className="w-full px-4 py-2 border border-border rounded-lg focus:outline-primary font-['Urbanist'] text-accent">
                            <option>Placeholder</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Confirm Button */}
                  <button
                    onClick={() => setShowOrderConfirmModal(true)}
                    className="w-full bg-primary hover:bg-cyan-500 text-white font-semibold font-['Urbanist'] py-3 rounded-lg transition-colors"
                  >
                    Confirm
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Order Detail */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-6">
              <h2 className="lg:text-xl md:text-lg text-base font-bold font-['Urbanist'] mb-6">
                Order Detail
              </h2>

              {/* Price Summary */}
              <div className="space-y-3 mb-6 pb-6 border-border rounded-lg">
                <div className="flex justify-between font-['Urbanist']">
                  <span className="lg:text-base md:text-sm text-xs">
                    Subtotal
                  </span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-['Urbanist']">
                  <span className="lg:text-base md:text-sm text-xs">GST</span>
                  <span className="font-medium">${gst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-['Urbanist'] text-xl font-bold pt-3 border-t border-gray-100">
                  <span>Total Price</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mb-6">
                <h3 className="lg:text-xl md:text-lg text-base font-bold font-['Urbanist'] mb-4">
                  Payments Methods
                </h3>
                <p className="lg:text-base md:text-sm text-xs font-['Urbanist'] mb-3">
                  Choose your payment methods
                </p>

                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={paymentMethod === "cash"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 text-cyan-400 accent-cyan-400"
                    />
                    <span className="lg:text-base md:text-sm text-xs font-['Urbanist']">
                      Cash on Delivery
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="bank"
                      checked={paymentMethod === "bank"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 text-cyan-400 accent-cyan-400"
                    />
                    <span className="lg:text-base md:text-sm text-xs font-['Urbanist']">
                      Bank Transfer
                    </span>
                  </label>
                </div>
              </div>

              {/* Proceed Button */}
              {!showStoreForm && (
                <button
                  onClick={() => setShowStoreForm(true)}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold font-['Urbanist'] py-3 rounded-lg transition-colors"
                >
                  Proceed
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Order Confirmation Modal */}
      {showOrderConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-sm w-full relative">
            {/* Close Button */}
            <button
              onClick={() => setShowOrderConfirmModal(false)}
              className="absolute top-4 right-4 text-accent hover:text-secondary"
            >
              <svg
                className="w-6 h-6"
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

            {/* Icon */}
            <div className="flex flex-col items-center mb-4">
              <div className="w-20 h-20 rounded-full bg-cyan-100 flex items-center justify-center">
                <span className="text-primary text-4xl font-bold">!</span>
              </div>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold font-['Urbanist'] text-center mb-2">
              Are you sure?
            </h3>

            {/* Message */}
            <p className="text-gray-400 text-center font-['Urbanist'] text-sm mb-6">
              Please check your order detail before you proceed the transaction
            </p>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowOrderConfirmModal(false)}
                className="flex-1 px-4 py-3 border-2 border-primary text-primary font-semibold font-['Urbanist'] rounded-lg hover:bg-cyan-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowOrderConfirmModal(false);
                  navigate("/allproducts");
                }}
                className="flex-1 px-4 py-3 bg-primary text-white font-semibold font-['Urbanist'] rounded-lg hover:bg-cyan-500 transition-colors"
              >
                Proceed
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-sm w-full relative">
            {/* Close Button */}
            <button
              onClick={handleCancelDelete}
              className="absolute top-4 right-4 text-accent hover:text-secondary"
            >
              <svg
                className="w-6 h-6"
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
            <div className="flex flex-col items-center mb-4">
              <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
                <span className="text-red-500 text-4xl font-bold">!</span>
              </div>
            </div>
            <h3 className="text-xl font-bold font-['Urbanist'] text-center mb-2">
              Remove Product?
            </h3>
            <p className="text-gray-400 text-center font-['Urbanist'] text-sm mb-6">
              Are you sure you want to remove this product from your cart?
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleCancelDelete}
                className="flex-1 px-4 py-3 border-2 border-primary text-primary font-semibold font-['Urbanist'] rounded-lg hover:bg-cyan-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 px-4 py-3 bg-red-500 text-white font-semibold font-['Urbanist'] rounded-lg hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
