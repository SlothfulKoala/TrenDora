import React from 'react';

function Clothing() {
    return (
        <>
            {/* Hero Section */}
            <section
                className="electronics-hero"
                style={{
                    backgroundImage: 'url("/Images/fashion cover.jpg")',
                }}
            >
                <div className="caption-box">
                    <h1>Fashion</h1>
                    <p>Fashion for Every Mood.</p>
                </div>
            </section>

            {/* Product Grid */}
            <section className="product-section">
                <h2>Top Picks in Fashion</h2>
                <div className="product-grid">
                    {/* Product Card 1 */}
                    <div className="product-card">
                        <img src="/Images/blazer.jpg" alt="Blazer" className="product-image" />
                        <div className="product-info">
                            <h3>Slim Fit Blazer</h3>
                            <p>Powerful performance for work and play.</p>
                            <span className="price">$899</span>
                            <button className="btn">Add to Cart</button>
                        </div>
                    </div>

                    {/* Product Card 2 */}
                    <div className="product-card">
                        <img src="/Images/denim jacket.jpg" alt="Smartphone" className="product-image" />
                        <div className="product-info">
                            <h3>Denim Jacket</h3>
                            <p>Latest features with stunning design.</p>
                            <span className="price">$499</span>
                            <button className="btn">Add to Cart</button>
                        </div>
                    </div>

                    {/* Product Card 3 */}
                    <div className="product-card">
                        <img src="/Images/lethersneaker.jpg" alt="Headphones" className="product-image" />
                        <div className="product-info">
                            <h3>Leather Sneaker</h3>
                            <p>Crystal clear sound and long battery life.</p>
                            <span className="price">$149</span>
                            <button className="btn">Add to Cart</button>
                        </div>
                    </div>

                    {/* Product Card 4 */}
                    <div className="product-card">
                        <img src="/Images/floral dress.jpg" alt="Headphones" className="product-image" />
                        <div className="product-info">
                            <h3>Floral Midi Dress</h3>
                            <p>Crystal clear sound and long battery life.</p>
                            <span className="price">$149</span>
                            <button className="btn">Add to Cart</button>
                        </div>
                    </div>

                    {/* Product Card 5 */}
                    <div className="product-card">
                        <img src="/Images/handbag.jpg" alt="Headphones" className="product-image" />
                        <div className="product-info">
                            <h3>Elegant Handbags</h3>
                            <p>Crystal clear sound and long battery life.</p>
                            <span className="price">$149</span>
                            <button className="btn">Add to Cart</button>
                        </div>
                    </div>

                    {/* Product Card 6 */}
                    <div className="product-card">
                        <img src="/Images/heels.jpg" alt="Headphones" className="product-image" />
                        <div className="product-info">
                            <h3>Heels</h3>
                            <p>Crystal clear sound and long battery life.</p>
                            <span className="price">$149</span>
                            <button className="btn">Add to Cart</button>
                        </div>
                    </div>

                    {/* Product Card 7 */}
                    <div className="product-card">
                        <img src="/Images/jewellery.jpg" alt="Headphones" className="product-image" />
                        <div className="product-info">
                            <h3>Statement Jewellery</h3>
                            <p>Crystal clear sound and long battery life.</p>
                            <span className="price">$149</span>
                            <button className="btn">Add to Cart</button>
                        </div>
                    </div>

                    {/* Product Card 8 */}
                    <div className="product-card">
                        <img src="/Images/caps.jpg" alt="Headphones" className="product-image" />
                        <div className="product-info">
                            <h3>Caps & Hats</h3>
                            <p>Crystal clear sound and long battery life.</p>
                            <span className="price">$149</span>
                            <button className="btn">Add to Cart</button>
                        </div>
                    </div>

                    {/* Product Card 9 */}
                    <div className="product-card">
                        <img src="/Images/sunglasses.jpg" alt="Headphones" className="product-image" />
                        <div className="product-info">
                            <h3>Trendy Sunglasses</h3>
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

export default Clothing;