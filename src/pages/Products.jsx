import { useCallback, useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import TableHOC from "../components/TableHOC.jsx";
import { Link } from "react-router-dom";
import layoutStyles from '../styles/Layout.module.css';
import styles from '../styles/Products.module.css';
import productsData from '../data/products.json';

const columns = productsData.columns;

const arr = productsData.products.map((product) => ({
  photo: <img src={product.photo} alt={product.name} />,
  name: product.name,
  price: product.price,
  stock: product.stock,
  action: <Link to={`/admin/product/${product.id}`}>Manage</Link>,
}));

const Products = () => {
  const [data] = useState(arr);

  const Table = useCallback(
    TableHOC(
      columns,
      data,
      styles.dashboardProductBox,
      "Products",
      true
    ),
    [data]
  );

  return (
    <div className={layoutStyles.adminContainer}>
      <Sidebar />
      <main>{Table()}</main>
    </div>
  );
};
export default Products;
