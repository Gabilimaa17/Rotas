import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>LOGO</div>
      <ul className={styles.links}>
       <li> <Link to = "/"> Home </Link> </li>
       <li> <Link to = "/Sobre"> Sobre </Link> </li>
       <li> <Link to = "/Servicos"> Serviços </Link> </li>
       <li> <Link to = "/Contato"> Contato </Link> </li>
       <li> <Link to = "/Extra"> Extra </Link> </li>
      </ul>
    </nav> 
    
  );
}
export default Navbar;
 