import Link from 'next/link'
import  styles from  './header.module.css'
import Navbar from './navbar'

const Header = () => {
  return (
   <header className={styles.header}>
    <Navbar/>
   
    <div  className={styles.right}>
                   <Link  className={styles.btn} href="/Register">Register Page</Link>
                   <Link  className={styles.btn} href="/Login">Login Page</Link>
    </div>

   </header>
  )
}

export default Header