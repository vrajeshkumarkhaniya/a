import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to <span>MyStore</span></h1>
          <p>Discover premium products with the best quality and style.</p>
          <button className="shop-btn">Shop Now</button>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured">
        <h2>Featured Products</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src="https://www.google.com/url?sa=i&url=https%3A%2F%2Funsplash.com%2Fs%2Fphotos%2Fheadphones&psig=AOvVaw0z6mysVkNfrIi9kiHSnL_L&ust=1757501051733000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCPiCvdi_y48DFQAAAAAdAAAAABAE" alt="Product 1" />
            <h3>Wireless Headphones</h3>
            <p>₹2,499</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="Product 2" />
            <h3>Smart Watch</h3>
            <p>₹3,999</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="Product 3" />
            <h3>Gaming Mouse</h3>
            <p>₹1,299</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
