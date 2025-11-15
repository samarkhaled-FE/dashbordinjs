import Sidebar from "../../components/Sidebar.jsx";
import { BarChart } from "../../components/Charts.jsx";
import layoutStyles from '../../styles/Layout.module.css';
import styles from '../../styles/Charts.module.css';
import barChartsData from '../../data/barCharts.json';

const BarCharts = () => {
  return (
    <div className={layoutStyles.adminContainer}>
      <Sidebar />
      <main className={styles.chartContainer}>
        <h1>Bar Charts</h1>
        <section>
          <BarChart
            data_1={barChartsData.topSellingProductsAndCustomers.data_1}
            data_2={barChartsData.topSellingProductsAndCustomers.data_2}
            title_1={barChartsData.topSellingProductsAndCustomers.title_1}
            title_2={barChartsData.topSellingProductsAndCustomers.title_2}
            bgColor_1={barChartsData.topSellingProductsAndCustomers.bgColor_1}
            bgColor_2={barChartsData.topSellingProductsAndCustomers.bgColor_2}
          />
          <h2>Top Selling Products & Top Customers</h2>
        </section>
        <section>
          <BarChart
            horizontal={barChartsData.ordersPerYear.horizontal}
            data_1={barChartsData.ordersPerYear.data_1}
            data_2={barChartsData.ordersPerYear.data_2}
            title_1={barChartsData.ordersPerYear.title_1}
            title_2={barChartsData.ordersPerYear.title_2}
            bgColor_1={barChartsData.ordersPerYear.bgColor_1}
            bgColor_2={barChartsData.ordersPerYear.bgColor_2}
            labels={barChartsData.months}
          />
          <h2>Orders throughout the year</h2>
        </section>
      </main>
    </div>
  );
};

export default BarCharts;