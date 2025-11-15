import Sidebar from "../../components/Sidebar.jsx";
import { DoughnutChart, PieChart } from "../../components/Charts.jsx";
import layoutStyles from '../../styles/Layout.module.css';
import styles from '../../styles/Charts.module.css';
import { categories } from "../../assets/data.json";
import pieChartsData from '../../data/pieCharts.json';

const PieCharts = () => {
  return (
    <div className={layoutStyles.adminContainer}>
      <Sidebar />
      <main className={styles.chartContainer}>
        <h1>Pie & Doughnut Charts</h1>
        <section>
          <div>
            <PieChart
              labels={pieChartsData.orderFulfillment.labels}
              data={pieChartsData.orderFulfillment.data}
              backgroundColor={pieChartsData.orderFulfillment.backgroundColor}
              offset={pieChartsData.orderFulfillment.offset}
            />
          </div>
          <h2>Order Fulfillment Ratio</h2>
        </section>

        <section>
          <div>
            <DoughnutChart
              labels={categories.map((i) => i.heading)}
              data={categories.map((i) => i.value)}
              backgroundColor={categories.map(
                (i) => `hsl(${i.value * 4},${i.value}%, 50%)`
              )}
              legends={false}
              offset={[0, 0, 0, 80]}
            />
          </div>
          <h2>Product Categories Ratio</h2>
        </section>

        <section>
          <div>
            <DoughnutChart
              labels={pieChartsData.stockAvailability.labels}
              data={pieChartsData.stockAvailability.data}
              backgroundColor={pieChartsData.stockAvailability.backgroundColor}
              legends={pieChartsData.stockAvailability.legends}
              offset={pieChartsData.stockAvailability.offset}
              cutout={pieChartsData.stockAvailability.cutout}
            />
          </div>
          <h2>Stock Availability</h2>
        </section>
        <section>
          <div>
            <DoughnutChart
              labels={pieChartsData.revenueDistribution.labels}
              data={pieChartsData.revenueDistribution.data}
              backgroundColor={pieChartsData.revenueDistribution.backgroundColor}
              legends={pieChartsData.revenueDistribution.legends}
              offset={pieChartsData.revenueDistribution.offset}
            />
          </div>
          <h2>Revenue Distribution</h2>
        </section>

        <section>
          <div>
            <PieChart
              labels={pieChartsData.usersAgeGroup.labels}
              data={pieChartsData.usersAgeGroup.data}
              backgroundColor={pieChartsData.usersAgeGroup.backgroundColor}
              offset={pieChartsData.usersAgeGroup.offset}
            />
          </div>
          <h2>Users Age Group</h2>
        </section>

        <section>
          <div>
            <DoughnutChart
              labels={pieChartsData.adminCustomers.labels}
              data={pieChartsData.adminCustomers.data}
              backgroundColor={pieChartsData.adminCustomers.backgroundColor}
              offset={pieChartsData.adminCustomers.offset}
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default PieCharts;