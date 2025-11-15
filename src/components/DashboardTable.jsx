import TableHOC from "./TableHOC.jsx";
import styles from '../styles/Dashboard.module.css';

const columns = [
  {
    Header: "Id",
    accessor: "id",
  },
  {
    Header: "Quantity",
    accessor: "quantity", 
  },
  {
    Header: "Discount",
    accessor: "discount",
  },
  {
    Header: "Amount",
    accessor: "amount",
  },
  {
    Header: "Status",
    accessor: "status",
  },
];

const DashboardTable = ({ data = [] }) => {
  return TableHOC(
    columns,
    data,
    styles.transactionBox,
    "Top Transaction"
  )();
};

export default DashboardTable;