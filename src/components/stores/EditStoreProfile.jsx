import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import flags from "/images/orders/flags.svg";

const EditStoreProfile = () => {
  const location = useLocation();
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

  // Function to get initials from name
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Modal state - tracks which section is being edited
  const [showModal, setShowModal] = useState(false);
  const [editingSection, setEditingSection] = useState(""); // "business", "address", "contact"
  const [tempFormData, setTempFormData] = useState({});

  // Form state
  const [formData, setFormData] = useState({
    // Business Details
    businessName: "Monica",
    tradingName: "Fernando",
    abnNumber: "95 093 913 321",
    acnNumber: "24/12/1985",
    businessIndustry: "monica.tan@example.com",
    mobileNumber: "+91 9876543210",
    businessAge: "+91 9876543210",
    // Address
    billingAddress: "Tamil Nadu, India, 600001",
    receiverCountry1: "India",
    postalAddress: "Tamil Nadu, India, 600001",
    address: "Tamil Nadu, India, 600001",
    receiverCountry2: "India",
    // Business Contact Details
    website: "pacificmart.com",
    email: "pacificmart@example.com",
    phone: "+91 9876543210",
    fax: "+91 9876543210",
    facebook: "PacificMart",
    linkedin: "PacificMart",
    twitter: "PacificMart",
    instagram: "PacificMart",
  });

  const handleInputChange = (field, value) => {
    setTempFormData((prev) => ({ ...prev, [field]: value }));
  };

  const openEditModal = (section) => {
    setEditingSection(section);
    setTempFormData({ ...formData });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingSection("");
    setTempFormData({});
  };

  const saveModalChanges = () => {
    setFormData({ ...tempFormData });
    closeModal();
  };

  return (
    <div className="w-full bg-background min-h-screen">
      <Navbar />

      <div className="w-full max-w-480 mx-auto lg:px-6 md:px-5 px-2 mt-1 md:mt-2 lg:mt-3 ">
        {/* Profile Header */}
        <div className="bg-foreground rounded-xl md:rounded-2xl p-3 md:p-4 lg:p-5 mb-3 md:mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative lg:w-15 lg:h-15 md:w-12 md:h-12 w-12 h-12 rounded-full bg-text flex items-center justify-center">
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
                +91 9876543210
              </p>
            </div>
          </div>

          <h3 className="text-text font-['Urbanist'] font-bold text-lg md:text-xl mb-4">
            Business Information
          </h3>

          {/* Three Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 p-3">
            {/* Business Details Column */}
            <div className="rounded-xl lg:p-3 md:p-2 p-1 bg-background">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-text font-['Urbanist'] font-semibold lg:text-lg md:text-base text-sm">
                  Business Details
                </h4>
                <button
                  onClick={() => openEditModal("business")}
                  className="text-primary text-sm hover:underline"
                >
                  Edit
                </button>
              </div>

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
            <div className="pt-3 lg:p-3 md:p-2 p-1 bg-background">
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
                  <div className="flex items-center gap-1">
                    <img
                      src={flags}
                      alt="Flag"
                      className="w-4 h-4 inline-block mr-1"
                    />
                    <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                      India
                    </span>
                  </div>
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
                  <div className="flex items-center gap-1">
                    <img
                      src={flags}
                      alt="Flag"
                      className="w-4 h-4 inline-block mr-1"
                    />
                    <span className="text-text font-bold lg:text-base md:text-sm text-xs font-['Urbanist'] text-right">
                      India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Contact Details */}
            <div className="pt-3 lg:p-3 md:p-2 p-1 bg-background">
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

      {/* Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div className="bg-foreground rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-border shadow-[0_8px_64px_0_rgba(0,0,0,0.45),0_2px_8px_0_rgba(0,0,0,0.25)]">
            <div className="sticky top-0 bg-foreground border-b border-border p-4 md:p-5 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-text font-['Urbanist'] font-bold text-lg md:text-xl">
                  Edit{" "}
                  {editingSection === "business"
                    ? "Business Details"
                    : editingSection === "address"
                      ? "Address"
                      : "Business Contact Details"}
                </h3>
                <button
                  onClick={closeModal}
                  className="text-secondary hover:text-text text-2xl leading-none"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="p-4 md:p-6">
              <div className="space-y-4">
                {editingSection === "business" && (
                  <>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Business name
                      </label>
                      <input
                        type="text"
                        value={tempFormData.businessName}
                        onChange={(e) =>
                          handleInputChange("businessName", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Trading name
                      </label>
                      <input
                        type="text"
                        value={tempFormData.tradingName}
                        onChange={(e) =>
                          handleInputChange("tradingName", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        ABN number
                      </label>
                      <input
                        type="text"
                        value={tempFormData.abnNumber}
                        onChange={(e) =>
                          handleInputChange("abnNumber", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        ACN number
                      </label>
                      <input
                        type="text"
                        value={tempFormData.acnNumber}
                        onChange={(e) =>
                          handleInputChange("acnNumber", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Business Industry
                      </label>
                      <input
                        type="text"
                        value={tempFormData.businessIndustry}
                        onChange={(e) =>
                          handleInputChange("businessIndustry", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Mobile number
                      </label>
                      <input
                        type="text"
                        value={tempFormData.mobileNumber}
                        onChange={(e) =>
                          handleInputChange("mobileNumber", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Business Age
                      </label>
                      <input
                        type="text"
                        value={tempFormData.businessAge}
                        onChange={(e) =>
                          handleInputChange("businessAge", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                  </>
                )}

                {editingSection === "address" && (
                  <>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Billing Address
                      </label>
                      <input
                        type="text"
                        value={tempFormData.billingAddress}
                        onChange={(e) =>
                          handleInputChange("billingAddress", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Receiver's country
                      </label>
                      <input
                        type="text"
                        value={tempFormData.receiverCountry1}
                        onChange={(e) =>
                          handleInputChange("receiverCountry1", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Postal Address
                      </label>
                      <input
                        type="text"
                        value={tempFormData.postalAddress}
                        onChange={(e) =>
                          handleInputChange("postalAddress", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Address
                      </label>
                      <input
                        type="text"
                        value={tempFormData.address}
                        onChange={(e) =>
                          handleInputChange("address", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Receiver's country
                      </label>
                      <input
                        type="text"
                        value={tempFormData.receiverCountry2}
                        onChange={(e) =>
                          handleInputChange("receiverCountry2", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                  </>
                )}

                {editingSection === "contact" && (
                  <>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Website
                      </label>
                      <input
                        type="text"
                        value={tempFormData.website}
                        onChange={(e) =>
                          handleInputChange("website", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={tempFormData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Phone
                      </label>
                      <input
                        type="text"
                        value={tempFormData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Fax
                      </label>
                      <input
                        type="text"
                        value={tempFormData.fax}
                        onChange={(e) =>
                          handleInputChange("fax", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Facebook
                      </label>
                      <input
                        type="text"
                        value={tempFormData.facebook}
                        onChange={(e) =>
                          handleInputChange("facebook", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        LinkedIn
                      </label>
                      <input
                        type="text"
                        value={tempFormData.linkedin}
                        onChange={(e) =>
                          handleInputChange("linkedin", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        X(Twitter)
                      </label>
                      <input
                        type="text"
                        value={tempFormData.twitter}
                        onChange={(e) =>
                          handleInputChange("twitter", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                    <div>
                      <label className="text-secondary font-['Urbanist'] text-sm block mb-2">
                        Instagram
                      </label>
                      <input
                        type="text"
                        value={tempFormData.instagram}
                        onChange={(e) =>
                          handleInputChange("instagram", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-border focus:outline-primary font-['Urbanist'] text-sm text-text bg-background"
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-border">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 rounded-lg border border-border text-text font-['Urbanist'] font-semibold text-sm hover:bg-background"
                >
                  Cancel
                </button>
                <button
                  onClick={saveModalChanges}
                  className="px-4 py-2 rounded-lg bg-primary text-foreground font-['Urbanist'] font-semibold text-sm hover:bg-opacity-90"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditStoreProfile;
