import './Newsletter.css';

function Newsletter() {
  return (
    <>
      <section className="section">
        <h2 className="newsletter-h2 gc upper">Subscribe now & get 20% off</h2>
        <div className="newsletter-input-container flex ">
          <input
            type="email"
            placeholder="Enter Your Email Here..."
            className="newsletter-input"
          />
          <button className="btn newsletter-btn">subscribe</button>
        </div>
      </section>
    </>
  );
}

export default Newsletter;
