// import { Link } from "react-router-dom";

import axios from "axios";
import { ShopService } from "../Sevices/ShopService";
import { useEffect, useState } from "react";

const Shop = () => {
  const [products, setProducts] = useState([]);

  const getData = async () => {
    try {
      const res = await ShopService.productsList();
      setProducts(res);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getData();
  }, []);

  return (
    <section className="shop">
      <div className="container">
        <div className="row">
          <h2 className="title">Shop Page</h2>
          <div className="productBox">
            {products.map((item) => (
              <div className="productCard" key={item.id}>
                <div className="image">
                  <img src={item.image} alt={item.title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shop;
