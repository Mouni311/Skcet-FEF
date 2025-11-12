// import React, { useState, useEffect ,createContext} from 'react';
// import './Product.css';

// function Product() {

//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetch(`${process.env.REACT_APP_API_URL}`)
//       .then((res) => res.json())
//       .then((data) => setProducts(data));
//   }, []);

//   return (
//     <div>
//       <h1>Products page</h1>
//       <div className="products-container">
//         {products.map((prod, i) => (
//           <div className="product-card" key={i}>
//             <img src={prod.image} alt="Product" />
//             <h2>{prod.title}</h2>
//             <p>Price: ₹{prod.price}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Product;



import React, { useState, useEffect} from 'react';
import './Product.css';

function Product() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div>
      <h1>Products page</h1>
      <div className="products-container">
        {products.map((prod, i) => (
          <div className="product-card" key={i}>
            <img src={prod.image} alt="Product" />
            <h2>{prod.title}</h2>
            <p>Price: ₹{prod.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;