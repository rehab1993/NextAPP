import Image from 'next/image';
import CloudImage from '../../../public/cloud-hosting.png'

const AboutPage = () => {
  return (
    <section className="fix-height  m-auto  ">
      <h1 className='text-3xl'>About Page</h1>
      <p>loremknw nlowdjw repudiandae veniam quaerat sunt sed alias aut fugiat sit autem repudiandae veniam quaerat sunt sed alias
         aut fugiat sit autem sed est voluptatem omnis possimus esse voluptatibus quis est aut tenetur dolor neque
         sed est voluptatem omnis possimus esse voluptatibus quis est aut tenetur dolor neque
      </p>
      <div>
        <Image src={CloudImage} alt='cloud' width={500} height={500}  priority />

      </div>

      </section>
  )
}
export default AboutPage;
