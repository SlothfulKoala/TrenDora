import React from 'react';

function Electronics() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="electronics-hero"
        style={{
          backgroundImage: 'url("/Images/electicover.jpg")',
        }}
      >
        <div className="caption-box">
          <h1>Electronics</h1>
          <p>Where Innovation Meets Everyday Life.</p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="product-section">
        <h2>Top Picks in Electronics</h2>
        <div className="product-grid">
          {/* Product Card 1 */}
          <div className="product-card">
            <img src="/Images/airpurifier.jpg" alt="Air Purifier" className="product-image" />
            <div className="product-info">
              <h3>Air Purifier</h3>
              <p>Breathe Better. Live Better.</p>
              <span className="price">$899</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 2 */}
          <div className="product-card">
            <img src="/Images/Alexa.jpg" alt="Alexa" className="product-image" />
            <div className="product-info">
              <h3>Alexa</h3>
              <p>Your Voice, Your World.</p>
              <span className="price">$499</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 3 */}
          <div className="product-card">
            <img src="/Images/Vaccumcleaner.jpg" alt="Vacuum Cleaner" className="product-image" />
            <div className="product-info">
              <h3>Vacuum Cleaner</h3>
              <p>Clean Smarter, Not Harder.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 4 */}
          <div className="product-card">
            <img src="/Images/DSLR.jpg" alt="DSLR" className="product-image" />
            <div className="product-info">
              <h3>DSLR</h3>
              <p>Capture Life in Every Frame.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 5 */}
          <div className="product-card">
            <img src="/Images/tripod.jpg" alt="Tripod Set" className="product-image" />
            <div className="product-info">
              <h3>Tripod Set</h3>
              <p>Steady Shots, Every Time.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 6 */}
          <div className="product-card">
            <img src="/Images/powerbank.jpg" alt="Powerbank" className="product-image" />
            <div className="product-info">
              <h3>Powerbank</h3>
              <p>Power That Moves With You.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 7 */}
          <div className="product-card">
            <img src="/Images/techglasses.jpg" alt="Tech Glasses" className="product-image" />
            <div className="product-info">
              <h3>Tech Glasses</h3>
              <p>See the Future in Style.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 8 */}
          <div className="product-card">
            <img src="/Images/Kindle.jpg" alt="Kindle" className="product-image" />
            <div className="product-info">
              <h3>Kindle</h3>
              <p>A Library in Your Hands.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 9 */}
          <div className="product-card">
            <img src="/Images/wireless.jpg" alt="Ear Pods" className="product-image" />
            <div className="product-info">
              <h3>Ear Pods</h3>
              <p>Pure Sound. Zero Limits.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Electronics;