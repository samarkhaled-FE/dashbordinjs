import Sidebar from "../components/Sidebar.jsx";
import { useState, useCallback } from "react";
import TableHOC from "../components/TableHOC.jsx";
import { Link } from "react-router-dom";
import layoutStyles from '../styles/Layout.module.css';
import styles from '../styles/Products.module.css';
import transactionsData from '../data/transactions.json';

const columns = transactionsData.columns;

const getStatusClassName = (status) => {
  if (status === "Processing") return "red";
  if (status === "Shipped") return "green";
  if (status === "Delivered") return "blue";
  return "";
};

const arr = transactionsData.transactions.map((transaction) => ({
  user: transaction.user,
  amount: transaction.amount,
  discount: transaction.discount,
  quantity: transaction.quantity,
  status: <span className={getStatusClassName(transaction.status)}>{transaction.status}</span>,
  action: <Link to={`/admin/transaction/${transaction.id}`} className="manage-link">Manage</Link>,
}));

const Transaction = () => {
  const [data] = useState(arr);

  const Table = useCallback(
    TableHOC(
      columns,
      data,
      styles.dashboardProductBox,
      "Transactions",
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
export default Transaction;
