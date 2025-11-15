import Sidebar from "../../components/Sidebar.jsx";
import { LineChart } from "../../components/Charts.jsx";
import layoutStyles from '../../styles/Layout.module.css';
import styles from '../../styles/Charts.module.css';
import lineChartsData from '../../data/lineCharts.json';

const LineCharts = () => {
  return (
    <div className={layoutStyles.adminContainer}>
      <Sidebar />
      <main className={styles.chartContainer}>
        <h1>Line Charts</h1>
        <section>
          <LineChart
            data={lineChartsData.activeUsers.data}
            label={lineChartsData.activeUsers.label}
            borderColor={lineChartsData.activeUsers.borderColor}
            backgroundColor={lineChartsData.activeUsers.backgroundColor}
            labels={lineChartsData.months}
          />
          <h2>Active Users</h2>
        </section>
        <section>
          <LineChart
            data={lineChartsData.totalProducts.data}
            backgroundColor={lineChartsData.totalProducts.backgroundColor}
            borderColor={lineChartsData.totalProducts.borderColor}
            label={lineChartsData.totalProducts.label}
            labels={lineChartsData.months}
          />
          <h2>Total Products (SKU)</h2>
        </section>

        <section>
          <LineChart
            data={lineChartsData.totalRevenue.data}
            backgroundColor={lineChartsData.totalRevenue.backgroundColor}
            borderColor={lineChartsData.totalRevenue.borderColor}
            label={lineChartsData.totalRevenue.label}
            labels={lineChartsData.months}
          />
          <h2>Total Revenue</h2>
        </section>

        <section>
          <LineChart
            data={lineChartsData.discountAllotted.data}
            backgroundColor={lineChartsData.discountAllotted.backgroundColor}
            borderColor={lineChartsData.discountAllotted.borderColor}
            label={lineChartsData.discountAllotted.label}
            labels={lineChartsData.months}
          />
          <h2>Discount Allotted</h2>
        </section>
      </main>
    </div>
  );
};

export default LineCharts;
