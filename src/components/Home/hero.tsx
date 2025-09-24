import {TiTick} from 'react-icons/ti'
import Image from 'next/image'
import CloudImage from '../../../public/cloud-hosting.png';
import styles from './hero.module.css'
const Hero = () => {
 
  return (
    <div className={styles.hero}>
        <h1>Cloud Hosting</h1>
        <p>The best web hosting solution for online success</p>
        <div>
        <div><TiTick />  Easy to use control panel</div>

        <div><TiTick /> Secure Hosting</div>

        <div><TiTick />Website  Maintainance</div>
        </div>
        <div>
            <Image src={CloudImage} alt='cloud'  width={500} height={500}/>
        </div>


      
       </div>

  )
}
export default Hero;