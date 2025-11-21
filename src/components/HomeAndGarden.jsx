import React from 'react';

function HomeAndGarden() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="electronics-hero"
        style={{
          backgroundImage: 'url("/Images/home cover.jpg")',
        }}
      >
        <div className="caption-box">
          <h1>Home & Garden</h1>
          <p>Style, comfort, and natural elegance.</p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="product-section">
        <h2>Top Picks in Home Decor</h2>
        <div className="product-grid">
          {/* Product Card 1 */}
          <div className="product-card">
            <img src="/Images/Bed.jpg" alt="Bedroom Aesthetics" className="product-image" />
            <div className="product-info">
              <h3>Bedroom Aesthetics</h3>
              <p>Powerful performance for work and play.</p>
              <span className="price">$899</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 2 */}
          <div className="product-card">
            <img src="/Images/Kitchen.jpg" alt="Modern Kitchen Decor" className="product-image" />
            <div className="product-info">
              <h3>Modern Kitchen Decor</h3>
              <p>Latest features with stunning design.</p>
              <span className="price">$499</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 3 */}
          <div className="product-card">
            <img src="/Images/Living Room.jpg" alt="Cozy Living Room Setup" className="product-image" />
            <div className="product-info">
              <h3>Cozy Living Room Setup</h3>
              <p>Crystal clear sound and long battery life.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 4 */}
          <div className="product-card">
            <img src="/Images/Garden.jpg" alt="Lush Outdoor Garden" className="product-image" />
            <div className="product-info">
              <h3>Lush Outdoor Garden</h3>
              <p>Crystal clear sound and long battery life.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 5 */}
          <div className="product-card">
            <img src="/Images/Tools.jpg" alt="Garden Tools Display" className="product-image" />
            <div className="product-info">
              <h3>Garden Tools Display</h3>
              <p>Crystal clear sound and long battery life.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 6 */}
          <div className="product-card">
            <img src="/Images/Planters.jpg" alt="Planters & Pots" className="product-image" />
            <div className="product-info">
              <h3>Planters & Pots</h3>
              <p>Crystal clear sound and long battery life.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 7 */}
          <div className="product-card">
            <img src="/Images/Patio.jpg" alt="Patio Furniture" className="product-image" />
            <div className="product-info">
              <h3>Patio Furniture</h3>
              <p>Crystal clear sound and long battery life.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 8 */}
          <div className="product-card">
            <img src="/Images/Wall Art.jpg" alt="Wall Art & Decor" className="product-image" />
            <div className="product-info">
              <h3>Wall Art & Decor</h3>
              <p>Crystal clear sound and long battery life.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>

          {/* Product Card 9 */}
          <div className="product-card">
            <img src="/Images/Balcony.jpg" alt="Balcony Garden Setup" className="product-image" />
            <div className="product-info">
              <h3>Balcony Garden Setup</h3>
              <p>Crystal clear sound and long battery life.</p>
              <span className="price">$149</span>
              <button className="btn">Add to Cart</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomeAndGarden;