import "./Product.css"


function Product({ title, price, features}) {
    let isDiscount = price>30000;
  const list = features.map((feature) => <li>{feature}</li>);
  let styles = {backgroundColor:isDiscount ? "pink" :"black"};
  
    return (
    <div className="Product" style={styles}>
      <h2>Product Title is {title}</h2>
      <h4>Price of product: ₹{price}</h4>
      {isDiscount ? <p>Dicount availabe 5%</p>: null}

     {/* <p>{list}</p>     i am not passing arrays */}

    </div>
    );
 
 
    
  
}

export default Product;