import { Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from '../components/LandingPage'
import IndividualLayout from '../features/individual/IndividualLayout'
import Dashboard from '../features/individual/dashboard/Dashboard'
import MyProductsUI from '../features/individual/myProducts/MyProductsUI'
import AddProduct from '../features/individual/myProducts/AddProduct'
import UploadDocument from '../features/individual/documents/UploadDocument'
import AddInsurance from '../features/individual/insurance/AddInsurance'
import ProductDetails from '../features/individual/myProducts/ProductPage'
import DocumentUi from '../features/individual/documents/DocumentUi'
import InsuranceUI from '../features/individual/insurance/InsuranceUI'
import ShopkeeperLayout from '../features/shopkeeper/ShopkeeperLayout'
import ShopkeeperDashboard from '../features/shopkeeper/Dashboard'
import AdminLayout from '../features/admin/AdminLayout'
import AdminDashboard from '../features/admin/Dashboard'
import ProtectedRoute from './ProtectedRoutes'
import { ROLES } from '../utils/roles'
import Login from '../components/Login'
import Signup from '../components/Signup'

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/individual/login" element={<Navigate to="/login" replace />} />
            <Route path="/individual/signup" element={<Navigate to="/signup" replace />} />

            <Route element={<ProtectedRoute role={ROLES.INDIVIDUAL} />}>
                <Route path="/individual" element={<IndividualLayout />}>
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
                    <Route path="dashboard" element={<ShopkeeperDashboard />} />
                </Route>
            </Route>

            <Route element={<ProtectedRoute role={ROLES.ADMIN} />}>
                <Route path="/admin" element={<AdminLayout />}>
                    <Route path="dashboard" element={<AdminDashboard />} />
                </Route>
            </Route>
        </Routes>
    )
}

export default AppRoutes