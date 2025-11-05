import { useContext, useEffect, useState } from 'react';
import Title from './Title';
import { ShopContext } from '../Context/ShopContext';
import ProductItem from './ProductItem';

function LatestCollection() {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  function spawnProducts() {
    if (products && products.length > 0) {
      let latestProducts = structuredClone(products);
      latestProducts = latestProducts.slice(0, 10);
      return setLatestProducts(latestProducts);
    }
  }

  useEffect(() => {
    spawnProducts();
  }, [products]);

  return (
    <>
      <section className="section latest-collection">
        <Title text1="latest" text2="collection" />
        <h3 className="subtitle">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse
          assumenda ea error, quisquam facere architecto excepturi suscipit
          necessitatibus.
        </h3>
        <div className="img-grid">
          {latestProducts.map((item, index) => {
            return (
              <ProductItem
                key={index}
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
              />
            );
          })}
        </div>
      </section>
    </>
  );
}

export default LatestCollection;
