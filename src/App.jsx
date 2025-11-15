import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Loader from "./components/Loader.jsx";

const Landing = lazy(() => import("./pages/Landing.jsx"));
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const Products = lazy(() => import("./pages/Products.jsx"));
const Customer = lazy(() => import("./pages/Customer.jsx"));
const Transaction = lazy(() => import("./pages/Transaction.jsx"));

const NewProduct = lazy(() => import("./pages/management/NewProduct.jsx"));
const ProductManagement = lazy(() => import("./pages/management/ProductManagement.jsx"));
const TransactionManagement = lazy(() => import("./pages/management/TransactionManagement.jsx"));

const BarCharts = lazy(() => import("./pages/charts/BarCharts.jsx"));
const LineCharts = lazy(() => import("./pages/charts/LineCharts.jsx"));
const PieCharts = lazy(() => import("./pages/charts/PieCharts.jsx"));

const Stopwatch = lazy(() => import("./pages/apps/Stopwatch.jsx"));
const CouponGenerator = lazy(() => import("./pages/apps/CouponGenerator.jsx"));
const Toss = lazy(() => import("./pages/apps/Toss.jsx"));

const App = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="admin/dashboard" element={<Dashboard />} />
        <Route path="admin/products" element={<Products />} />
        <Route path="admin/customer" element={<Customer />} />
        <Route path="admin/transaction" element={<Transaction />} />
        <Route path="admin/product/new" element={<NewProduct />} />
        <Route path="admin/product/:id" element={<ProductManagement />} />
        <Route path="admin/transaction/:id" element={<TransactionManagement />} />
        <Route path="admin/transaction/:id" element={<TransactionManagement />} />
        <Route path="admin/chart/bar" element={<BarCharts />} />
        <Route path="admin/chart/line" element={<LineCharts />} />
        <Route path="admin/chart/pie" element={<PieCharts />} />
        <Route path="admin/app/stopwatch" element={<Stopwatch />} />
        <Route path="admin/app/coupon" element={<CouponGenerator />} />
        <Route path="admin/app/toss" element={<Toss />} />
      </Routes>
    </Suspense>
  );
};
export default App;
