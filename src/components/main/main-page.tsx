import React from "react";

export const MainPage: React.FC = () => {
  return (
    <div className="main-page">
      <header className="header">
        <h1>Welcome to E-Shop</h1>
        <p>Your one-stop destination for quality products</p>
      </header>

      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="products-grid"></div>
      </section>

      <section className="promotions">
        <h2>Special Offers</h2>
        <p>Check back soon for amazing deals!</p>
      </section>
    </div>
  );
};

export default MainPage;
