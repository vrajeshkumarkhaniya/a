import "./Products.css";

const Products = () => {
  let productList = [
    { id: 1, name: "Laptop", price: "₹50,000" },
    { id: 2, name: "Mobile", price: "₹20,000" },
    { id: 3, name: "Headphones", price: "₹2,000" },
    { id: 4, name: "Smartwatch", price: "₹5,000" },
    { id: 5, name: "Keyboard", price: "₹1,200" },
  ];

  return (
    <div className="products">
      <h2>Products</h2>
      <div className="product-list">
        {productList.map((p) => (
          <div key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p>{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
