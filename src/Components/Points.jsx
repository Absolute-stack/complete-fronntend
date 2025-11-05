import { assets } from '../assets/assets';

function Points() {
  return (
    <>
      <section className="points-container flex-sa gap-2 section">
        <div className="point-container gc">
          <img src={assets.exchange_icon} alt="" />
          <p className="tc subtitle">Easy Exchange Policy</p>
          <p>We offer hassle free exchange policy</p>
        </div>
        <div className="point-container gc">
          <img src={assets.quality_icon} alt="" />
          <p className="tc subtitle">7 days return policy</p>
          <p>We provide 7 days free return policy</p>
        </div>
        <div className="point-container gc">
          <img src={assets.support_img} alt="" />
          <p className="tc subtitle">Best customer support</p>
          <p>We provide 24/7 customer support</p>
        </div>
      </section>
    </>
  );
}

export default Points;
