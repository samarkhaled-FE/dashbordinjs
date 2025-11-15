import { useCallback, useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import TableHOC from "../components/TableHOC.jsx";
import { FaTrash } from "react-icons/fa";
import layoutStyles from '../styles/Layout.module.css';
import styles from '../styles/Products.module.css';
import customersData from '../data/customers.json';

const columns = customersData.columns;

const arr = customersData.customers.map((customer) => ({
  avatar: (
    <img
      style={{
        borderRadius: "50%",
      }}
      src={customer.avatar}
      alt={customer.name}
    />
  ),
  name: customer.name,
  email: customer.email,
  gender: customer.gender,
  role: customer.role,
  action: (
    <button>
      <FaTrash />
    </button>
  ),
}));

const Customer = () => {
  const [data] = useState(arr);

  const Table = useCallback(
    TableHOC(
      columns,
      data,
      styles.dashboardProductBox,
      "dashboard_product_box",
      "Customers",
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
export default Customer;
