import Product from "./Product.jsx";

function ProductTab() {
  const option = ["hi-tech", "durable", "fast"];
  const noFeatures = []; // empty array for products with no features

  return (
    <>
      <Product title="Phone" price={20000} features={option} />
      <Product title="Laptop" price={50000} features={noFeatures} />
      <Product title="Pen" price={10} features={noFeatures} />
    </>
  );
}

export default ProductTab;
