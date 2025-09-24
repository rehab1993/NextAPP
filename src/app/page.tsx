import Hero from '@/components/Home/hero';
import WebHostingPlan from '@/components/Home/WebHostingPlan';

const HomePage = () => {
 
  return (
    <section>
      <Hero/>
      <h2>Choose Your Web Hosting </h2>
      <div className='container m-auto flex justify-center items-center my-7 flex-wrap'>
        <WebHostingPlan/>
        <WebHostingPlan/>
        <WebHostingPlan/>
      </div>
      
    </section>

  )
}
export default HomePage;
