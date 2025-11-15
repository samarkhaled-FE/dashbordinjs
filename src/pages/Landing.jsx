import {Link} from 'react-router-dom';
import styles from '../styles/Layout.module.css';

const Landing=()=>{
return <main className={styles.landingPage}>
<h1>E-Commerce Admin Dashboard</h1>
<button><Link to="/admin/dashboard">Visit Dashboard</Link></button>
</main>
}
export default Landing;