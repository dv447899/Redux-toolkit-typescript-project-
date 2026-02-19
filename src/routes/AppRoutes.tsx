import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Dashboard from '../pages/Dashboard';
import ProductList from '../pages/ProductList';
import OrderList from '../pages/OrderList';
import SendProduct from '../pages/SendProduct';

export default function AppRoutes(): React.JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/products" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<ProductList />} />
        <Route path="orders" element={<OrderList />} />
        <Route path="send" element={<SendProduct />} />
      </Route>
    </Routes>
  );
}
