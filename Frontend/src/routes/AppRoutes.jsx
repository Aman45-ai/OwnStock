
import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "../components/LandingPage";
import Login from "../components/Login";
import Signup from "../components/Signup";

import IndividualLayout from "../features/individual/IndividualLayout";
import Dashboard from "../features/individual/dashboard/Dashboard";
import MyProductsUI from "../features/individual/myProducts/MyProductsUI";
import AddProduct from "../features/individual/myProducts/AddProduct";
import UploadDocument from "../features/individual/documents/UploadDocument";
import AddInsurance from "../features/individual/insurance/AddInsurance";
import ProductDetails from "../features/individual/myProducts/ProductPage";
import DocumentUi from "../features/individual/documents/DocumentUi";
import InsuranceUI from "../features/individual/insurance/InsuranceUI";

import ShopkeeperLayout from "../features/shopkeeper/ShopkeeperLayout";
import ShopkeeperDashboard from "../features/shopkeeper/dashboard/Dashboard";
import Inventory from "../features/shopkeeper/inventory/Inventories";
import Sales from "../features/shopkeeper/sales/Sales";

import AdminLayout from "../features/admin/AdminLayout";
import AdminDashboard from "../features/admin/dashboard/Dashboard";
import AdminSection from "../features/admin/AdminSection";

import ProtectedRoute from "./ProtectedRoutes";
import { ROLES } from "../utils/roles";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/individual/login"
        element={<Navigate to="/login" replace />}
      />

      <Route
        path="/individual/signup"
        element={<Navigate to="/signup" replace />}
      />

      <Route element={<ProtectedRoute role={ROLES.INDIVIDUAL} />}>
        <Route path="/individual" element={<IndividualLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<MyProductsUI />} />
          <Route path="new-product" element={<AddProduct />} />
          <Route path="documents" element={<DocumentUi />} />
          <Route path="upload-document" element={<UploadDocument />} />
          <Route path="insurance" element={<InsuranceUI />} />
          <Route path="add-insurance" element={<AddInsurance />} />
          <Route path="product-page/:id" element={<ProductDetails />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute role={ROLES.SHOPKEEPER} />}>
        <Route path="/shopkeeper" element={<ShopkeeperLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<ShopkeeperDashboard />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="sales" element={<Sales />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute role={ROLES.ADMIN} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="shopkeepers" element={<AdminSection />} />
          <Route path="individuals" element={<AdminSection />} />
          <Route path="users" element={<AdminSection />} />
          <Route path="products" element={<AdminSection />} />
          <Route path="sales" element={<AdminSection />} />
          <Route path="activities" element={<AdminSection />} />
          <Route path="settings" element={<AdminSection />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
