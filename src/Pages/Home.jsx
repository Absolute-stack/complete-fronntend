import BestSellers from '../Components/BestSellers';
import Hero from '../Components/Hero';
import LatestCollection from '../Components/LatestCollection';
import Newsletter from '../Components/Newsletter';
import Points from '../Components/Points';

function Home() {
  return (
    <>
      <Hero />
      <LatestCollection />
      <BestSellers />
      <Points />
      <Newsletter />
    </>
  );
}

export default Home;
