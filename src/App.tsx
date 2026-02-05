import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import MainLayout from './components/Layout/MainLayout';
import CatalogPage from './pages/CatalogPage';
import AdminAddItemPage from './pages/AdminAddItemPage';
import AdminEditItemPage from './pages/AdminEditItemPage';
import CartPage from './pages/CartPage';
import { CartProvider } from './context/CartContext';
import CheckoutPage from './pages/CheckoutPage';
import ProfilePage from './pages/ProfilePage';
import CardFormPage from './pages/CardFormPage';
import EditProfilePage from './pages/EditProfilePage';
import OrdersPage from './pages/OrdersPage';
import EditOrderPage from './pages/EditOrderPage';
import ProtectedRoute from './components/Protected/ProtectedRoute';
import AdminPanelPage from './pages/AdminPanelPage';
import AdminUserCardsPage from './pages/AdminUserCardsPage';
import AdminEditUserPage from './pages/AdminEditUserPage';
import AdminRoute from './components/Protected/AdminRoute';


function App() {
  return (
    <CartProvider>
     <Router>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route element={<ProtectedRoute/>}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
           
            <Route path="/cart" element={<CartPage />} />
            <Route path="/profile" element={<ProfilePage/>} />
            <Route path="/profile/edit" element={<EditProfilePage/>} />
            <Route path="/profile/cards/add" element={<CardFormPage/>} />
            <Route path="/profile/cards/edit/:id" element={<CardFormPage/>} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/orders/edit/:id" element={<EditOrderPage />} />
            <Route path="*" element={<Navigate to="/" />} />

            <Route element={<AdminRoute />}>
              <Route path="/item/add" element={<AdminAddItemPage />} />
              <Route path="/item/edit/:id" element={<AdminEditItemPage />} />
              <Route path="/admin/users" element={<AdminPanelPage />} />
              <Route path="/admin/users/edit/:id" element={<AdminEditUserPage />}/>
              <Route path="/admin/users/:userId/cards" element={<AdminUserCardsPage />} />
            </Route>
          </Route>
        </Route>
      </Routes>
     </Router>
    </CartProvider>
  );
}

export default App;