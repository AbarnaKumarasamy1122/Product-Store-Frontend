import { Routes, Route } from "react-router-dom";
import Login from "../components/login/Login";
import SignUp from "../components/SignUp/SignUp";
import AllProducts from "../components/allproducts/AllProducts";
import Stock from "../components/stock/Stock";
import Category from "../components/settings/Category";
import Suppliers from "../components/settings/Suppliers";
import Brand from "../components/settings/Brand";
import PaymentOption from "../components/settings/PaymentOption";
import Orders from "../components/orders/Orders";
import Invoice from "../components/invoice/Invoice";
import Stores from "../components/stores/Stores";
import SingleStoresProfile from "../components/stores/SingleStoresProfile";
import EditStoreProfile from "../components/stores/EditStoreProfile";
import SingleOrder from "../components/orders/SingleOrder";
import SingleInvoice from "../components/invoice/SingleInvoice";
import Cart from "../components/cart/Cart";
import ProtectedRoute from "../components/common/ProtectedRoute";

const AllRoutes = () => {
  return (
    <div className="2xl:w-384 2xl:mx-auto">
      <Routes>
        {/* Public Routes */}
        <Route index element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected Routes */}
        <Route
          path="/allproducts"
          element={
            <ProtectedRoute>
              <AllProducts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/stock"
          element={
            <ProtectedRoute>
              <Stock />
            </ProtectedRoute>
          }
        />
        <Route
          path="/category"
          element={
            <ProtectedRoute>
              <Category />
            </ProtectedRoute>
          }
        />
        <Route
          path="/brand"
          element={
            <ProtectedRoute>
              <Brand />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment"
          element={
            <ProtectedRoute>
              <PaymentOption />
            </ProtectedRoute>
          }
        />
        <Route
          path="/suppliers"
          element={
            <ProtectedRoute>
              <Suppliers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders/:orderId"
          element={
            <ProtectedRoute>
              <SingleOrder />
            </ProtectedRoute>
          }
        />
        <Route
          path="/invoice"
          element={
            <ProtectedRoute>
              <Invoice />
            </ProtectedRoute>
          }
        />
        <Route
          path="/invoice/:invoiceId"
          element={
            <ProtectedRoute>
              <SingleInvoice />
            </ProtectedRoute>
          }
        />
        <Route
          path="/stores"
          element={
            <ProtectedRoute>
              <Stores />
            </ProtectedRoute>
          }
        />
        <Route
          path="/stores/:id"
          element={
            <ProtectedRoute>
              <SingleStoresProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/stores/:id/edit"
          element={
            <ProtectedRoute>
              <EditStoreProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default AllRoutes;
