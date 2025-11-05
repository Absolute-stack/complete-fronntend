import { assets } from '../assets/assets';
import './Hero.css';
function Hero() {
  return (
    <>
      <section className="section hero gc">
        <div className="hero-text-container">
          <div className="flex gap-1">
            <p className="line"></p>
            <h2 className="upper highlight">our bestsellers</h2>
          </div>
          <h2 className="upper highlight main-hero-h2">latest arrivals</h2>
          <div className="flex gap-1">
            <h2 className="upper highlight">shop now</h2>
            <p className="line"></p>
          </div>
        </div>
        <div className="hero-img-container">
          <img className="hero-img" src={assets.hero_img} alt="" />
        </div>
      </section>
    </>
  );
}

export default Hero;
