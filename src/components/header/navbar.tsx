"use client"
import Link from 'next/link'
import styles from './Header.module.css'
import { GrTechnology } from "react-icons/gr";
import {useState} from 'react';
import { AiOutlineMenu } from "react-icons/ai";
import { IoClose } from "react-icons/io5";



const Navbar = () => {
    const [toggle,setToggle] = useState(false)
  return (
     <nav  className={styles.navbar}>
        <div>
            <Link className={styles.logo} href="/">Cloud <GrTechnology/> Hosting </Link>
            <div className={styles.menu}>
            {toggle ? <IoClose onClick={()=>setToggle(false)}/> : <AiOutlineMenu onClick={()=>setToggle(true)}/>}
            </div>
        </div>
      <div className={styles.navLinkWrapper}
      style={{clipPath:toggle && "polygon(0 0, 100% 0, 100% 100%, 0 100%)"||""}}>
          <ul className={styles.navLinks}>
                   <Link onClick={()=>setToggle(false)} className={styles.navLink} href="/">Home Page</Link>
                   <Link onClick={()=>setToggle(false)} className={styles.navLink} href="/admin">Admin Page</Link>
                   <Link onClick={()=>setToggle(false)} className={styles.navLink} href="/about">About Page</Link>
                   <Link onClick={()=>setToggle(false)} className={styles.navLink} href="/articles">Articles Page</Link>
                 

        </ul>
      </div>

    </nav>
  )
}

export default Navbar