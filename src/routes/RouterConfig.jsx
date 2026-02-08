import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "../pages/LocalPages/Homepage.jsx";
import RootLayout from "../components/layouts/RootLayout.jsx";
import ContactPage from "../pages/LocalPages/ContactPage.jsx";
import ProductsPage from "../pages/LocalPages/ProductsPage.jsx";
import ErrorPage from "../pages/error/ErrorPage.jsx";
import CartPage from "../pages/HeaderPages/CartPage.jsx";
import WishlistPage from "../pages/HeaderPages/WishlistPage.jsx";
import LoginPage from "../pages/auth/LoginPage.jsx";
import ProductDetails from "../components/logics/product/ProductDetails.jsx";
import AdminLayout from "../layouts/AdminLayout.jsx";
import AdminDashboard from "../components/logics/dashboard/AdminDashboard.jsx";
import AddProduct from "../components/logics/product/AddProduct.jsx";
import AddBanner from "../components/logics/banners/AddBanner.jsx";
import ManageBanners from "../components/logics/banners/ManageBanners.jsx";
import ManageProducts from "../components/logics/product/ManageProducts.jsx";
import ManageUsers from "../components/logics/users/ManageUsers.jsx";
import ManageOrders from "../components/logics/users/ManageOrders.jsx";
import UserLayout from "../layouts/UserLayout.jsx";
import UserDashboard from "../components/logics/dashboard/UserDashboard.jsx";
import OrderHistory from "../components/logics/dashboard/OrderHistory.jsx";
import ProfilePage from "../pages/user/ProfilePage.jsx";
import SignupPage from "../pages/auth/SignupPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { path: "login", element: <LoginPage /> },
            { path: "", element: <Homepage /> },
            { path: "products", element: <ProductsPage /> },
            { path: "contact", element: <ContactPage /> },
            { path: "cart", element: <CartPage /> },
            { path: "product/:id", element: <ProductDetails /> },
            { path: "wishlist", element: <WishlistPage /> },
            { path: "signup", element: <SignupPage /> },

        ]
    },

    {
        path: "/admin",
        element: (
            <ProtectedRoute>
                <AdminLayout />
            </ProtectedRoute>
        ),
        children: [
            { path: "", element: <AdminDashboard /> },
            { path: "add-product", element: <AddProduct /> },
            { path: "add-banner", element: <AddBanner /> },
            { path: "banners", element: <ManageBanners /> },
            { path: "users", element: <ManageUsers /> },
            { path: "products", element: <ManageProducts /> },
            { path: "orders", element: <ManageOrders /> },
            { path: "contact", element: <ContactPage /> },
            { path: "cart", element: <CartPage /> },
            { path: "product/:id", element: <ProductDetails /> },
            { path: "wishlist", element: <WishlistPage /> },
            { path: "login", element: <LoginPage /> },
        ]
    },

    {
        path: "/user",
        element: (
            <ProtectedRoute>
                <UserLayout />
            </ProtectedRoute>
        ),
        children: [
            { path: "", element: <UserDashboard /> },
            { path: "profile", element: <ProfilePage /> },
            { path: "orders", element: <OrderHistory /> },
            { path: "wishlist", element: <WishlistPage /> },
        ]
    },

    {
        path: "*",
        element: <ErrorPage />
    }
])

export default function RouterConfig() {
    return <RouterProvider router={router} />;
}