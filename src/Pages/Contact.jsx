import { assets } from '../assets/assets';
import Newsletter from '../Components/Newsletter';
import Title from '../Components/Title';
import './Contact.css';
function Contact() {
  return (
    <>
      <section className="section">
        <Title text1="Contact" text2="us" />
        <div className="cuwrapper">
          <div className="contact-us-img-holder">
            <img src={assets.contact_img} alt="" />
          </div>
          <div className="contact-us-text">
            <h2>Our Store</h2>
            <div>
              <p>Tel:+233 551 467 062</p>
              <p>Email:darkahkofi@gmail.com</p>
            </div>
            <h2 className="cap">Careers at Forever</h2>
            <p>Lorem ipsum dolor, sit amet consectetur.</p>
            <button>Explore Jobs</button>
          </div>
        </div>
        <Newsletter />
      </section>
    </>
  );
}

export default Contact;
