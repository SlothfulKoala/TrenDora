import React from 'react';

function Sports() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="electronics-hero"
        style={{
          backgroundImage: 'url("/Images/sportscoverpage.jpg")',
        }}
      >
        <div className="caption-box">
          <h1>Sports</h1>
          <p>Unleash the Athlete in You.</p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="product-section">
        <h2>Top Picks in Sports Gear</h2>
        <div className="product-grid">
          {/* Product Card 1 */}
          <div className="product-card">
            <img src="/Images/cricket kit.jpg" alt="Cricket Kit" className="product-image" />
            <div className="product-info">
              <h3>Cricket Kit</h3>
              <p>Own the Pitch.</p>
              <span className="price">$899</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 2 */}
          <div className="product-card">
            <img src="/Images/football.jpg" alt="Football" className="product-image" />
            <div className="product-info">
              <h3>Football</h3>
              <p>Kick Off Greatness</p>
              <span className="price">$499</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 3 */}
          <div className="product-card">
            <img src="/Images/basketball.jpg" alt="Basketball" className="product-image" />
            <div className="product-info">
              <h3>Basketball</h3>
              <p>Rise Above the Rim.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 4 */}
          <div className="product-card">
            <img src="/Images/protective gear.jpg" alt="Protective Gear" className="product-image" />
            <div className="product-info">
              <h3>Protective Gear</h3>
              <p>Play Safe. Stay Strong.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 5 */}
          <div className="product-card">
            <img src="/Images/badminton.jpg" alt="Badminton Racket" className="product-image" />
            <div className="product-info">
              <h3>Badminton Racket</h3>
              <p>Smash Your Limits.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 6 */}
          <div className="product-card">
            <img src="/Images/tennis.jpg" alt="Tennis Racket" className="product-image" />
            <div className="product-info">
              <h3>Tennis Racket</h3>
              <p>Game. Set. Victory.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 7 */}
          <div className="product-card">
            <img src="/Images/Yoga mat.jpg" alt="Yoga mat" className="product-image" />
            <div className="product-info">
              <h3>Yoga Mat</h3>
              <p>Find Your Balance.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 8 */}
          <div className="product-card">
            <img src="/Images/dumbell.jpg" alt="Dumbell" className="product-image" />
            <div className="product-info">
              <h3>Dumbell</h3>
              <p>Strength in Every Rep.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 9 */}
          <div className="product-card">
            <img src="/Images/bicycle.jpg" alt="Bicycle" className="product-image" />
            <div className="product-info">
              <h3>Bicycle</h3>
              <p>Ride Beyond Boundaries</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Sports;