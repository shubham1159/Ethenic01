import React, { useState, useEffect , useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  HiOutlineSearch,
  HiOutlineUser,
  HiOutlineHeart,
  HiOutlineShoppingBag,
} from "react-icons/hi";

const wishlistItems = [
  {
    id: 1,
    title: "Noir Elegance",
    price: "₹1499",
    image: "/assets/products/prod02.jpg",
  },
  {
    id: 2,
    title: "Amber Musk",
    price: "₹1799",
    image: "/assets/video/hero05.jpg",
  },
  {
    id: 3,
    title: "Rose Bloom",
    price: "₹1399",
    image: "/assets/video/hero02.jpg",
  },
];

const cartItems = [
  {
    id: 101,
    title: "Ocean Mist",
    price: "₹1299",
    image: "/assets/video/cat03.jpg",
  },
  {
    id: 102,
    title: "Golden Oud",
    price: "₹1999",
    image: "/assets/video/cat02.jpg",
  },
];

const getTotalPrice = () => {
  return cartItems.reduce((total, item) => {
    const price = parseInt(item.price.replace(/[^\d]/g, ""));
    return total + price;
  }, 0);
};

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showSignupForm, setShowSignupForm] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (isHomePage) {
      const handleScroll = () => {
        setScrolled(window.scrollY > 20);
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setScrolled(true);
    }
  }, [isHomePage]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <header
        className={`custom-navbar ${scrolled ? "scrolled" : ""} ${
          !isHomePage ? "fixed-navbar" : ""
        }`}
      >
        <div className="nav-left" onClick={() => setShowMenu(true)}>
          <span className={`menu-icon ${scrolled ? "dark" : "light"}`}>
            &#9776;
          </span>
        </div>

        <div className="nav-center">
          <div
            className={`custom-logo ${scrolled ? "dark" : "light"}`}
            onClick={() => navigate("/")}
          >
            Nivara
          </div>
        </div>

        <div className="nav-right">
          <HiOutlineSearch
            className={`nav-icon ${scrolled ? "dark" : "light"}`}
            onClick={() => setOpen(true)}
          />

          <div className="profile-dropdown-wrapper" ref={dropdownRef}>
            <HiOutlineUser
              className={`nav-icon ${scrolled ? "dark" : "light"}`}
              onClick={() => setShowProfileDropdown((prev) => !prev)}
            />
            {showProfileDropdown && (
              <div className="profile-dropdown">
                <span
                  onClick={() => {
                    setShowLoginForm(true);
                    setShowSignupForm(false);
                    setShowProfileDropdown(false);
                  }}
                >
                  Login / Signup
                </span>
                <span
                  onClick={() => {
                    navigate("/myProfile");
                    setShowProfileDropdown(false);
                  }}
                >
                  My Profile
                </span>
              </div>
            )}
          </div>

          <HiOutlineHeart
            className={`nav-icon ${scrolled ? "dark" : "light"}`}
            onClick={() => setShowWishlist(true)}
          />
          <HiOutlineShoppingBag
            className={`nav-icon ${scrolled ? "dark" : "light"}`}
            onClick={() => setShowCart(true)}
          />
        </div>
      </header>

      {showLoginForm && (
        <div className="login-slide-form">
          <div className="login-header">
            <h4>Login</h4>
            <button onClick={() => setShowLoginForm(false)}>
              <i className="bi bi-x-lg rotate-on-hover"  ></i>
            </button>
          </div>
          <form className="login-form">
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Login</button>
            <button type="button" className="google-login">Login with Google</button>
            <p className="form-link">
              Don’t have an account?{' '}
              <span onClick={() => {
                setShowLoginForm(false);
                setShowSignupForm(true);
              }}>Sign up</span>
            </p>
          </form>
        </div>
      )}

      {showSignupForm && (
        <div className="login-slide-form">
          <div className="login-header">
            <h4>Sign Up</h4>
            <button onClick={() => setShowSignupForm(false)} >
              <i className="bi bi-x-lg rotate-on-hover" ></i>
            </button>
          </div>
          <form className="login-form">
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Sign Up</button>
            <p className="form-link">
              Already have an account?{' '}
              <span onClick={() => {
                setShowSignupForm(false);
                setShowLoginForm(true);
              }}>Login</span>
            </p>
          </form>
        </div>
      )}

      {/* Search Bar */}
      <div className={`top-search-bar ${open ? "active" : ""}`}>
        <div className="search-inner container">
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            autoFocus
          />
          <button
            className="close-btn"
            onClick={() => setOpen(false)}
            style={{ border: "none", backgroundColor: "transparent" }}
          >
            <i className="bi bi-x-lg rotate-on-hover"></i>
          </button>
        </div>
      </div>

      {/* Wishlist Offcanvas */}
      {showWishlist && (
        <>
          <div
            className="wishlist-overlay"
            onClick={() => setShowWishlist(false)}
          ></div>
          <div className="wishlist-offcanvas show left-slide">
            <div className="wishlist-header">
              <span className="wishlist-title">My Wishlist</span>
              <button
                className="wishlist-close-btn"
                onClick={() => setShowWishlist(false)}
              >
                <i class="bi bi-x-lg rotate-on-hover"></i>
              </button>
            </div>

            <div className="wishlist-items">
              {wishlistItems.map((item) => (
                <div
                  className="wishlist-item"
                  key={item.id}
                  onClick={() => {
                    navigate("/productDetail");
                    setShowWishlist(false);
                  }}
                >
                  <img src={item.image} alt={item.title} />
                  <div className="wishlist-item-details">
                    <div className="wishlist-item-title">{item.title}</div>
                    <div className="wishlist-item-price">{item.price}</div>
                    <div className="wishlist-item-actions">
                      <button className="remove-btn">Remove</button>
                      <button className="add-btn">Add to Cart</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Cart Offcanvas */}
      {showCart && (
        <>
          <div
            className="wishlist-overlay"
            onClick={() => setShowCart(false)}
          ></div>
          <div className="wishlist-offcanvas show left-slide">
            <div className="wishlist-header">
              <span className="wishlist-title">My Cart</span>
              <button
                className="wishlist-close-btn"
                onClick={() => setShowCart(false)}
              >
                <i class="bi bi-x-lg rotate-on-hover"></i>
              </button>
            </div>

            <div className="wishlist-items">
              {cartItems.map((item) => (
                <div
                  className="wishlist-item"
                  key={item.id}
                  onClick={() => {
                    navigate("/productDetail");
                    setShowCart(false);
                  }}
                >
                  <img src={item.image} alt={item.title} />
                  <div className="wishlist-item-details">
                    <div className="wishlist-item-title">{item.title}</div>
                    <div className="wishlist-item-price">{item.price}</div>
                    <div className="wishlist-item-actions">
                      <button className="remove-btn">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-bottom">
              <div className="cart-total">
                <span>Total:</span>
                <span>₹{getTotalPrice()}</span>
              </div>
              <div className="cart-total">
                <span>GST (18%):</span>
                <span>₹{Math.round(getTotalPrice() * 0.18)}</span>
              </div>
              <div className="cart-total grand-total">
                <span>Grand Total:</span>
                <span>
                  ₹{getTotalPrice() + Math.round(getTotalPrice() * 0.18)}
                </span>
              </div>
              <button
                className="checkout-btn"
                onClick={() => {
                  setShowCart(false);
                  navigate("/checkout");
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}

      {/* Sidebar Menu */}
      <div className={`left-menu ${showMenu ? "show" : ""}`}>
        <div className="menu-header">
          <span className="menu-label">MENU</span>
          <button className="close-btn" onClick={() => setShowMenu(false)}>
            <i class="bi bi-x-lg rotate-on-hover"></i>
          </button>
        </div>
        <nav className="menu-links">
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <div className="nav-icons-mobile">
          <HiOutlineSearch
            className="nav-icon"
            onClick={() => {
              setOpen(true);
              setShowMenu(false);
            }}
          />
          <HiOutlineUser
            className="nav-icon"
            onClick={() => {
              navigate("/myProfile");
              setShowMenu(false);
            }}
          />
          <HiOutlineHeart
            className="nav-icon"
            onClick={() => {
              setShowWishlist(true);
              setShowMenu(false);
            }}
          />
          <HiOutlineShoppingBag
            className="nav-icon"
            onClick={() => {
              setShowCart(true);
              setShowMenu(false);
            }}
          />
        </div>
      </div>

      {showMenu && (
        <div className="overlay" onClick={() => setShowMenu(false)} />
      )}
    </>
  );
};

export default Header;
