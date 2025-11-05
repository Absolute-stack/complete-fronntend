import { assets } from '../assets/assets';
import Newsletter from '../Components/Newsletter';
import Title from '../Components/Title';
import Title2 from '../Components/Title2';
import './About.css';

function About() {
  return (
    <>
      <section className="section about">
        <Title text1="about" text2="us" />
        <div className="about-intro-top">
          <div className="about-intro-img-holder">
            <img src={assets.about_img} alt="" />
          </div>
          <div className="about-intro-text about-flow">
            <p>
              🏢 About Us Welcome to [Your Company Name] — your trusted
              destination for quality, innovation, and reliability. At our core,
              we’re more than just a business; we’re a team of passionate
              individuals who believe in creating meaningful products and
              lasting experiences. Since our beginning, our mission has been
              simple: to make everyday life better for our customers through
              thoughtful design, exceptional service, and a commitment to
              excellence.
            </p>
            <p>
              🌍 Our Vision We aim to become a leading brand that inspires trust
              and creativity across the globe. By continuing to listen, learn,
              and improve, we hope to make a lasting difference in our
              customers’ lives and our industry. 🤝 Join Us on Our Journey Thank
              you for visiting [Your Company Name]. We’re thrilled to have you
              here! Whether you’re a first-time visitor or a long-time customer,
              we appreciate your trust and support. Together, let’s continue to
              build something amazing. Our Mission
            </p>
            <p>
              <b className="cap">our mission</b>
              <br />
              🌟 Our Story Every great idea starts small. What began as a simple
              vision has grown into a brand known for quality, creativity, and
              customer satisfaction. Over the years, we’ve built a community of
              loyal customers who share our passion for great products and
              honest values.
            </p>
          </div>
        </div>
        <div className="section">
          <Title2 text1="why" text2="choose us" />
          <div className="about-points-wrapper flex">
            <div className="about-point-container">
              <h2 className="tc">Quality Assurance</h2>
              <p className="tc">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptas voluptates vero commodi. Possimus ab perferendis iste
                numquam quod ullam aliquam facilis impedit repellat saepe labore
                reprehenderit a, molestias eligendi. Fugiat provident in tempore
                rem odio repellat et, deleniti modi at.
              </p>
            </div>
            <div className="about-point-container">
              <h2 className="tc">Quality Assurance</h2>
              <p className="tc">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptas voluptates vero commodi. Possimus ab perferendis iste
                numquam quod ullam aliquam facilis impedit repellat saepe labore
                reprehenderit a, molestias eligendi. Fugiat provident in tempore
                rem odio repellat et, deleniti modi at.
              </p>
            </div>
            <div className="about-point-container">
              <h2 className="tc">Quality Assurance</h2>
              <p className="tc">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptas voluptates vero commodi. Possimus ab perferendis iste
                numquam quod ullam aliquam facilis impedit repellat saepe labore
                reprehenderit a, molestias eligendi. Fugiat provident in tempore
                rem odio repellat et, deleniti modi at.
              </p>
            </div>
          </div>
        </div>
        <Newsletter />
      </section>
    </>
  );
}

export default About;
