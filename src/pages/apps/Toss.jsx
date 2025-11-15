import { useState } from "react";
import Sidebar from "../../components/Sidebar.jsx";
import layoutStyles from '../../styles/Layout.module.css';
import styles from '../../styles/Apps.module.css';

const Toss = () => {
  const [angle, setAngle] = useState(0);

  const flipCoin = () => {
    if (Math.random() > 0.5) setAngle((prev) => prev + 180);
    else setAngle((prev) => prev + 360);
  };

  return (
    <div className={layoutStyles.adminContainer}>
      <Sidebar />
      <main className={styles.dashboardAppContainer}>
        <h1>Toss A Coin</h1>
        <section>
          <article
            className={styles.tosscoin}
            onClick={flipCoin}
            style={{
              transform: `rotateY(${angle}deg)`,
            }}
          >
            <div></div>
            <div></div>
          </article>
        </section>
      </main>
    </div>
  );
};

export default Toss;