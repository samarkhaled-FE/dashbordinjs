import Sidebar from "../components/Sidebar.jsx";
import { BsSearch } from "react-icons/bs";
import { FaRegBell } from "react-icons/fa";
import { HiTrendingDown, HiTrendingUp } from "react-icons/hi";
import {BiMaleFemale} from 'react-icons/bi';
import USER_FALLBACK_IMAGE from "../assets/userpic.png";
import data from '../assets/data.json';
import dashboardData from '../data/dashboard.json';
import {BarChart, DoughnutChart} from "../components/Charts.jsx";
import DashboardTable from "../components/DashboardTable.jsx";
import layoutStyles from '../styles/Layout.module.css';
import styles from '../styles/Dashboard.module.css';

const WidgetItem = ({ heading, value, percent, color, amount=false }) => (
  <article className={styles.widget}>
    <div className={styles.widgetInfo}>
      <p>{heading}</p>
      <h4>{amount ? `$${value}` : value}</h4>
      {percent > 0 ? (
        <span className="text-green">
          <HiTrendingUp /> +{percent}%
        </span>
      ) : (
        <span className="text-red">
          <HiTrendingDown /> {percent}%
        </span>
      )}
    </div>
    <div className={styles.widgetCircle} style={{background:`conic-gradient(${color} ${Math.abs(percent)/100*360}deg, rgb(255,255,255) 0)`}}>
        <span style={{color:color}}>{percent}%</span>
    </div>
  </article>
);

const CategoryItem = ({ color, value, heading }) => (
    <div className={styles.categoryItem}>
      <h5>{heading}</h5>
      <div>
        <div
          style={{
            backgroundColor: color,
            width: `${value}%`,
          }}
        ></div>
      </div>
      <span>{value}%</span>
    </div>
  );

const Dashboard = () => {
  return (
    <div className={layoutStyles.adminContainer}>
      <Sidebar />
      <main className={styles.dashboard}>
        <div className={styles.bar}>
          <BsSearch />
          <input type="text" placeholder="Search..." />
          <FaRegBell />
          <img src={USER_FALLBACK_IMAGE} alt="User" />
        </div>
        <section className={styles.widgetContainer}>
          {dashboardData.widgets.map((widget, index) => (
            <WidgetItem
              key={index}
              percent={widget.percent}
              amount={widget.amount}
              value={widget.value}
              heading={widget.heading}
              color={widget.color}
            />
          ))}
        </section>
        <section className={styles.graphContainer}>
             <div className={styles.revenueChart}>
             <h2>Revenue & Transactions</h2>
             <BarChart
              data_2={dashboardData.revenueChart.data_2}
              data_1={dashboardData.revenueChart.data_1}
              title_1={dashboardData.revenueChart.title_1}
              title_2={dashboardData.revenueChart.title_2}
              bgColor_1={dashboardData.revenueChart.bgColor_1}
              bgColor_2={dashboardData.revenueChart.bgColor_2}
            />
             </div>
             <div className={styles.dashboardCategories}>
              <h2>Inventory</h2>
              <div>
                {
                    data.categories.map((category)=><CategoryItem key={category.heading} heading={category.heading} value={category.value} color={`hsl(${category.value*4},100%,50%)`} />)
                }
              </div>
             </div>
        </section>
        <section className={styles.transactionContainer}>
            <div className={styles.transactionBox}>
                <h2>Gender Ratio</h2>
                <DoughnutChart
              labels={dashboardData.genderRatio.labels}
              data={dashboardData.genderRatio.data}
              backgroundColor={dashboardData.genderRatio.backgroundColor}
              cutout={dashboardData.genderRatio.cutout}
            />
                <p><BiMaleFemale/></p>
            </div>
            <DashboardTable data={data.transaction} />
        </section>
      </main>
    </div>
  );
};
export default Dashboard;

