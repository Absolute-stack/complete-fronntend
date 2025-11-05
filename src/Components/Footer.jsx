import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';
import { use, useEffect, useState } from 'react';

function Footer() {
  const [year, setYear] = useState(null);

  function getYear() {
    const date = new Date();
    const year = date.getFullYear();
    return setYear(year);
  }

  useEffect(() => {
    getYear();
    return;
  }, []);
  return (
    <>
      <footer className="footer ">
        <div className="footer-brand">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eveniet
            cupiditate ducimus dolores iusto, quaerat atque?
          </p>
        </div>
        <div className="footer-links-container">
          <h3 className="upper">quick links</h3>
          <ul className="footer-ul">
            <Link className="footer-link">Home</Link>
            <Link className="footer-link">Collection</Link>
            <Link className="footer-link">About</Link>
            <Link className="footer-link">Contact</Link>
          </ul>
        </div>
        <div className="footer-links-container">
          <h3 className="upper">get in touch</h3>
          <ul className="footer-ul">
            <Link className="footer-link">+233 551 467 062</Link>
            <Link className="footer-link">imdeabsolute@gmail.com</Link>
          </ul>
        </div>
        <div className="footer-bottom">
          <p className="cap">
            made with care by absolute-stack &copy; {year} all rights reserved
          </p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
