import { NavLink } from 'react-router-dom';
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';
import './Navbar.css';
import { useContext } from 'react';
import { ShopContext } from '../Context/ShopContext';
function Navbar() {
  const location = useLocation();
  const { showSearch, setShowSearch, toggleSearch } = useContext(ShopContext);
  return (
    <>
      <nav className="nav flex-sb">
        <div className="nav-img-holder">
          <img src={assets.logo} alt="" />
        </div>
        <nav>
          <ul className="nav-item-mid flex gap-1">
            <NavLink className="nav-link-mid" to="/">
              Home
            </NavLink>
            <NavLink className="nav-link-mid" to="/collection">
              Collection
            </NavLink>
            <NavLink className="nav-link-mid" to="/about">
              About
            </NavLink>
            <NavLink className="nav-link-mid" to="/contact">
              Contact
            </NavLink>
          </ul>
        </nav>
        <div className="nav-right flex gap-1">
          {location.pathname == '/collection' ? (
            <img
              onClick={toggleSearch}
              className="btn-icon"
              src={assets.search_icon}
              alt=""
            />
          ) : (
            ''
          )}
          <div className="nav-profile-container">
            <img className="btn-icon" src={assets.profile_icon} alt="" />
            <ul>
              <NavLink className="quick-links" to="/">
                My Profile
              </NavLink>
              <NavLink className="quick-links" to="/orders">
                My Orders
              </NavLink>
              <NavLink className="quick-links" to="/login">
                Logout
              </NavLink>
            </ul>
          </div>
          <div className="nav-cart-container">
            <img className="btn-icon" src={assets.cart_icon} alt="" />
            <p className="cart-number">0</p>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
