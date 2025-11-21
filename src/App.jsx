import { useState } from 'react';
import './style.css';
import Clothing from './components/Clothing';
import Contact from './components/Contact';
import Electronics from './components/Electronics';
import HomeAndGarden from './components/HomeAndGarden';
import Login from './components/Login';
import Sports from './components/Sports';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  // If the active section is 'account', show the Login page and nothing else.
  if (activeSection === 'account') {
    return <Login onLoginSuccess={() => setActiveSection('home')} />;
  }

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <a href="#" className="logo" onClick={() => setActiveSection('home')}>
              TrenDora
            </a>

            <div className="search-bar">
              <input type="text" placeholder="Search products..." />
              <button className="search-btn">🔍</button>
            </div>

            <div className="header-icons">
              <button className="icon-btn" onClick={() => setActiveSection('account')} title="Account">
                👤
              </button>
              <button className="icon-btn" onClick={() => setActiveSection('wishlist')} title="Wishlist">
                ❤️
              </button>
              <button className="icon-btn" onClick={() => setActiveSection('cart')} title="Cart">
                🛒
                <span className="cart-count">3</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="nav">
        <div className="container">
          <ul className="nav-menu">
            <li>
              <a href="#" onClick={() => setActiveSection('home')} className={activeSection === 'home' ? 'active' : ''}>
                Home
              </a>
            </li>
            <li>
              <a href="#" onClick={() => setActiveSection('account')}>
                Log In
              </a>
            </li>
            <li>
              <a href="#" onClick={() => setActiveSection('electronics')}>
                Electronics
              </a>
            </li>
            <li>
              <a href="#" onClick={() => setActiveSection('clothing')}>
                Fashion
              </a>
            </li>
            <li>
              <a href="#" onClick={() => setActiveSection('home-garden')}>
                Home & Garden
              </a>
            </li>
            <li>
              <a href="#" onClick={() => setActiveSection('sports')}>
                Sports
              </a>
            </li>
            <li>
              <a href="#" onClick={() => setActiveSection('contact')}>
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* --- Page Sections (Conditionally Rendered) --- */}

      {/* Home Section */}
      {activeSection === 'home' && (
        <main id="home" className="page-section active">
          {/* HERO CAROUSEL */}
          <section
            id="hero-carousel"
            className="carousel slide"
            data-bs-ride="carousel"
            data-bs-interval="4000"
          >
            {/* Controls */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#hero-carousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true" />
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#hero-carousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true" />
              <span className="visually-hidden">Next</span>
            </button>

            {/* Indicators */}
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#hero-carousel"
                data-bs-slide-to="0"
                className="active"
              />
              <button type="button" data-bs-target="#hero-carousel" data-bs-slide-to="1" />
              <button type="button" data-bs-target="#hero-carousel" data-bs-slide-to="2" />
              <button type="button" data-bs-target="#hero-carousel" data-bs-slide-to="3" />
              <button type="button" data-bs-target="#hero-carousel" data-bs-slide-to="4" />
            </div>

            {/* Carousel Inner (all items must be inside this) */}
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  src="/Images/electronicscover.jpg" // IMPORTANT: See instruction #3
                  className="d-block w-100 hero-carousel-img"
                  alt="Electronics"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h1 className="display-3 fw-bold playfair-font">
                    Power up your life with the latest tech.
                  </h1>
                  <p className="lead">
                    Discover cutting-edge gadgets and electronics designed to make your everyday smarter,
                    faster, and more exciting.
                  </p>
                  <a
                    href="#"
                    onClick={() => setActiveSection('electronics')}
                    className="btn btn-lg hero-btn mt-4"
                  >
                    Explore Appliances
                  </a>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="/Images/Fashioncover.jpg"
                  className="d-block w-100 hero-carousel-img"
                  alt="Fashion"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h1 className="display-3 fw-bold playfair-font">
                    Complete your look with the perfect touch.
                  </h1>
                  <p className="lead">
                    From elegant pieces to trendy must-haves, our accessories are crafted to add style and
                    personality to every outfit.
                  </p>
                  <a
                    href="#"
                    onClick={() => setActiveSection('clothing')}
                    className="btn btn-lg hero-btn mt-4"
                  >
                    Explore Fashion
                  </a>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="/Images/homegardencover.jpg"
                  className="d-block w-100 hero-carousel-img"
                  alt="Home & Garden"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h1 className="display-3 fw-bold playfair-font">
                    Bring beauty and comfort to every corner
                  </h1>
                  <p className="lead">
                    Transform your living space with décor that blends warmth, elegance, and creativity —
                    making every corner feel like home.
                  </p>
                  <a
                    href="#"
                    onClick={() => setActiveSection('home-garden')}
                    className="btn btn-lg hero-btn mt-4"
                  >
                    Explore Interior
                  </a>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="/Images/sportscover.jpg"
                  className="d-block w-100 hero-carousel-img"
                  alt="Sports"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h1 className="display-3 fw-bold playfair-font">
                    Fuel your passion for performance.
                  </h1>
                  <p className="lead">
                    Whether you’re training, competing, or just staying active, our sports gear is built
                    to boost energy, strength, and confidence.
                  </p>
                  <a
                    href="#"
                    onClick={() => setActiveSection('sports')}
                    className="btn btn-lg hero-btn mt-4"
                  >
                    Explore Sports Gear
                  </a>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="/Images/homescover.jpg"
                  className="d-block w-100 hero-carousel-img"
                  alt="Cover"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h1 className="display-3 fw-bold playfair-font">Your lifestyle, your store.</h1>
                  <p className="lead">
                    One destination for all your needs — fashion, electronics, home décor, and more. Shop
                    smart, live stylish, and embrace convenience.
                  </p>
                  <a
                    href="#"
                    onClick={() => setActiveSection('home')}
                    className="btn btn-lg hero-btn mt-4"
                  >
                    Explore Site
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Categories Section */}
          <section className="categories">
            <div className="container">
              <h2 className="section-title">Shop by Category</h2>
              <div className="category-grid">
                <a
                  href="#"
                  onClick={() => setActiveSection('electronics')}
                  className="category-card-link"
                >
                  <div className="category-card">
                    <div className="category-image">
                      <img src="/Images/Electronics.jpg" alt="Electronics" height="250" width="400" />
                    </div>
                    <div className="category-info">
                      <h3>Electronics</h3>
                      <p>Latest gadgets and tech</p>
                    </div>
                  </div>
                </a>
                <a
                  href="#"
                  onClick={() => setActiveSection('clothing')}
                  className="category-card-link"
                >
                  <div className="category-card">
                    <div className="category-image">
                      <img src="/Images/Fashion.jpg" alt="Fashion" height="250" width="400" />
                    </div>
                    <div className="category-info">
                      <h3>Fashion</h3>
                      <p>Trendy clothing and accessories</p>
                    </div>
                  </div>
                </a>
                <a
                  href="#"
                  onClick={() => setActiveSection('home-garden')}
                  className="category-card-link"
                >
                  <div className="category-card">
                    <div className="category-image">
                      <img
                        src="/Images/Home and Garden.jpg"
                        alt="Home and Garden"
                        width="400"
                        height="250"
                      />
                    </div>
                    <div className="category-info">
                      <h3>Home & Garden</h3>
                      <p>Everything for your home</p>
                    </div>
                  </div>
                </a>
                <a href="#" onClick={() => setActiveSection('sports')} className="category-card-link">
                  <div className="category-card">
                    <div className="category-image">
                      <img src="/Images/Sports.jpg" alt="Sports" width="400" height="250" />
                    </div>
                    <div className="category-info">
                      <h3>Sports</h3>
                      <p>Fitness and outdoor gear</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </section>

          {/* Featured Products */}
          <section className="products">
            <div className="container">
              <h2 className="section-title">Featured Products</h2>
              <div className="product-grid">
                <div className="product-card">
                  <div className="product-image">
                    <img src="/Images/Smartphone.jpg" height="300" width="380" />
                    <span className="product-badge">New</span>
                  </div>
                  <div className="product-info">
                    <h3 className="product-title">Smartphone Pro</h3>
                    <div className="product-price">$699.99</div>
                    <div className="product-rating">
                      <span className="stars">⭐⭐⭐⭐⭐</span>
                      <span>(4.8)</span>
                    </div>
                    <button className="add-to-cart">Add to Cart</button>
                  </div>
                </div>

                <div className="product-card">
                  <div className="product-image">
                    <img src="/Images/Sport shoes.jpg" height="300" width="380" />
                    <span className="product-badge">Sale</span>
                  </div>
                  <div className="product-info">
                    <h3 className="product-title">Running Shoes</h3>
                    <div className="product-price">$89.99</div>
                    <div className="product-rating">
                      <span className="stars">⭐⭐⭐⭐⭐</span>
                      <span>(4.6)</span>
                    </div>
                    <button className="add-to-cart">Add to Cart</button>
                  </div>
                </div>

                <div className="product-card">
                  <div className="product-image">
                    <img src="/Images/Gaming_Laptop.jpg" height="300" width="400" />
                  </div>
                  <div className="product-info">
                    <h3 className="product-title">Gaming Laptop</h3>
                    <div className="product-price">$1,299.99</div>
                    <div className="product-rating">
                      <span className="stars">⭐⭐⭐⭐⭐</span>
                      <span>(4.9)</span>
                    </div>
                    <button className="add-to-cart">Add to Cart</button>
                  </div>
                </div>

                <div className="product-card">
                  <div className="product-image">
                    <img src="/Images/Wireless Headphone.jpg" height="300" width="400" />
                  </div>
                  <div className="product-info">
                    <h3 className="product-title">Wireless Headphones</h3>
                    <div className="product-price">$199.99</div>
                    <div className="product-rating">
                      <span className="stars">⭐⭐⭐⭐⭐</span>
                      <span>(4.6)</span>
                    </div>
                    <button className="add-to-cart">Add to Cart</button>
                  </div>
                </div>

                <div className="product-card">
                  <div className="product-image">
                    <img src="/Images/Men's Suit.jpg" height="300" width="400" />
                  </div>
                  <div className="product-info">
                    <h3 className="product-title">Men's Suit</h3>
                    <div className="product-price">$341.88</div>
                    <div className="product-rating">
                      <span className="stars">⭐⭐⭐⭐⭐</span>
                      <span>(4.4)</span>
                    </div>
                    <button className="add-to-cart">Add to Cart</button>
                  </div>
                </div>

                <div className="product-card">
                  <div className="product-image">
                    <img src="/Images/Gardening kit.jpg" height="300" width="400" />
                  </div>
                  <div className="product-info">
                    <h3 className="product-title">Gardening Kit</h3>
                    <div className="product-price">$113.96</div>
                    <div className="product-rating">
                      <span className="stars">⭐⭐⭐⭐⭐</span>
                      <span>(4.7)</span>
                    </div>
                    <button className="add-to-cart">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="features">
            <div className="container">
              <h2 className="section-title">Why Choose TrenDora?</h2>
              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon">🚚</div>
                  <h3>Free Shipping</h3>
                  <p>Free shipping on orders over $50. Fast and reliable delivery to your doorstep.</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">🔒</div>
                  <h3>Secure Payment</h3>
                  <p>
                    Your payment information is protected with industry-leading security measures.
                  </p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">↩️</div>
                  <h3>Easy Returns</h3>
                  <p>30-day return policy. Not satisfied? Return it hassle-free for a full refund.</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">🎧</div>
                  <h3>24/7 Support</h3>
                  <p>Our customer service team is available around the clock to help you.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Newsletter Section */}
          <section className="newsletter">
            <div className="container">
              <h2>Stay Updated</h2>
              <p>Subscribe to our newsletter for exclusive deals and the latest product updates.</p>
              <form className="newsletter-form">
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter your email address"
                />
                <button type="submit" className="newsletter-btn">
                  Subscribe
                </button>
              </form>
            </div>
          </section>
        </main>
      )}

      {/* Products Section */}
      {activeSection === 'products' && (
        <section id="products" className="page-section">
          <div className="container">
            <h1 className="section-title">All Products</h1>
            <div className="product-grid">
              {/* More products would be dynamically loaded here */}
              <div className="product-card">
                <div className="product-image">📱</div>
                <div className="product-info">
                  <h3 className="product-title">Smartphone Pro</h3>
                  <div className="product-price">$699.99</div>
                  <div className="product-rating">
                    <span className="stars">⭐⭐⭐⭐⭐</span>
                    <span>(4.8)</span>
                  </div>
                  <button className="add-to-cart">Add to Cart</button>
                </div>
              </div>
              {/* Repeat for more products */}
            </div>
          </div>
        </section>
      )}

      {/* Cart Section */}
      {activeSection === 'cart' && (
        <section id="cart" className="page-section">
          <div className="container">
            <h1 className="section-title">Shopping Cart</h1>
            <div className="cart-item">
              <div
                className="cart-item-image"
                style={{
                  background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '1.5rem',
                }}
              >
                📱
              </div>
              <div style={{ flex: 1 }}>
                <h3>Smartphone Pro</h3>
                <p>Color: Black, Storage: 128GB</p>
                <p style={{ fontWeight: 'bold', color: '#667eea' }}>$699.99</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button
                  style={{
                    background: '#f0f0f0',
                    border: 'none',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    cursor: 'pointer',
                  }}
                >
                  -
                </button>
                <span>1</span>
                <button
                  style={{
                    background: '#f0f0f0',
                    border: 'none',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    cursor: 'pointer',
                  }}
                >
                  +
                </button>
                <button
                  style={{
                    background: '#ff6b35',
                    color: 'white',
                    border: 'none',
                    padding: '8px 12px',
                    borderRadius: '5px',
                    cursor: 'pointer',
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="cart-total">
              <h3>Order Summary</h3>
              <p>Subtotal: $699.99</p>
              <p>Shipping: Free</p>
              <p>Tax: $56.00</p>
              <hr />
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Total: $755.99</p>
              <button className="cta-btn" style={{ width: '100%', marginTop: '1rem' }}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {activeSection === 'contact' && <Contact />}

      {/* Account Section */}
      {activeSection === 'account' && (
        <section id="account" className="page-section">
          <div className="container">
            <h1 className="section-title">My Account</h1>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem',
              }}
            >
              <div
                style={{
                  background: 'white',
                  padding: '2rem',
                  borderRadius: '15px',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                }}
              >
                <h3>Login</h3>
                <form style={{ marginTop: '1rem' }}>
                  <div className="form-group">
                    <input type="email" placeholder="Email" required />
                  </div>
                  <div className="form-group">
                    <input type="password" placeholder="Password" required />
                  </div>
                  <button type="submit" className="submit-btn" style={{ width: '100%' }}>
                    Login
                  </button>
                </form>
              </div>
              <div
                style={{
                  background: 'white',
                  padding: '2rem',
                  borderRadius: '15px',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                }}
              >
                <h3>Create Account</h3>
                <form style={{ marginTop: '1rem' }}>
                  <div className="form-group">
                    <input type="text" placeholder="Full Name" required />
                  </div>
                  <div className="form-group">
                    <input type="email" placeholder="Email" required />
                  </div>
                  <div className="form-group">
                    <input type="password" placeholder="Password" required />
                  </div>
                  <div className="form-group">
                    <input type="password" placeholder="Confirm Password" required />
                  </div>
                  <button type="submit" className="submit-btn" style={{ width: '100%' }}>
                    Sign Up
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Wishlist Section */}
      {activeSection === 'wishlist' && (
        <section id="wishlist" className="page-section">
          <div className="container">
            <h1 className="section-title">My Wishlist</h1>
            <div className="product-grid">
              <div className="product-card">
                <div className="product-image">💻</div>
                <div className="product-info">
                  <h3 className="product-title">Gaming Laptop</h3>
                  <div className="product-price">$1,299.99</div>
                  <div className="product-rating">
                    <span className="stars">⭐⭐⭐⭐⭐</span>
                    <span>(4.9)</span>
                  </div>
                  <button className="add-to-cart">Add to Cart</button>
                  <button
                    style={{
                      background: '#ff6b35',
                      color: 'white',
                      border: 'none',
                      padding: '12px',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      width: '100%',
                      marginTop: '0.5rem',
                    }}
                  >
                    Remove from Wishlist
                  </button>
                </div>
              </div>
              <div className="product-card">
                <div className="product-image">🎧</div>
                <div className="product-info">
                  <h3 className="product-title">Wireless Headphones</h3>
                  <div className="product-price">$199.99</div>
                  <div className="product-rating">
                    <span className="stars">⭐⭐⭐⭐⭐</span>
                    <span>(4.7)</span>
                  </div>
                  <button className="add-to-cart">Add to Cart</button>
                  <button
                    style={{
                      background: '#ff6b35',
                      color: 'white',
                      border: 'none',
                      padding: '12px',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      width: '100%',
                      marginTop: '0.5rem',
                    }}
                  >
                    Remove from Wishlist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Electronics Section */}
      {activeSection === 'electronics' && <Electronics />}

      {/* Clothing Section */}
      {activeSection === 'clothing' && <Clothing />}

      {/* Home & Garden Section */}
      {activeSection === 'home-garden' && <HomeAndGarden />}

      {/* Sports Section */}
      {activeSection === 'sports' && <Sports />}

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>TrenDora</h3>
              <p>
                Your trusted online shopping destination. We bring you the best products at
                competitive prices with exceptional customer service.
              </p>
              <div className="social-icons">
                <a href="#" className="social-icon">
                  📘
                </a>
                <a href="#" className="social-icon">
                  🐦
                </a>
                <a href="#" className="social-icon">
                  📷
                </a>
                <a href="#" className="social-icon">
                  💼
                </a>
              </div>
            </div>

            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul>
                <li>
                  <a href="#" onClick={() => setActiveSection('home')}>
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" onClick={() => setActiveSection('products')}>
                    Products
                  </a>
                </li>
                <li>
                  <a href="#" onClick={() => setActiveSection('contact')}>
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">FAQ</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Categories</h3>
              <ul>
                <li>
                  <a href="#" onClick={() => setActiveSection('electronics')}>
                    Electronics
                  </a>
                </li>
                <li>
                  <a href="#" onClick={() => setActiveSection('clothing')}>
                    Fashion
                  </a>
                </li>
                <li>
                  <a href="#" onClick={() => setActiveSection('home-garden')}>
                    Home & Garden
                  </a>
                </li>
                <li>
                  <a href="#" onClick={() => setActiveSection('sports')}>
                    Sports
                  </a>
                </li>
                <li>
                  <a href="#">Books</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Customer Service</h3>
              <ul>
                <li>
                  <a href="#">Shipping Info</a>
                </li>
                <li>
                  <a href="#">Returns</a>
                </li>
                <li>
                  <a href="#">Track Order</a>
                </li>
                <li>
                  <a href="#">Size Guide</a>
                </li>
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2025 TrenDora. All rights reserved. | Terms of Service | Privacy Policy</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;