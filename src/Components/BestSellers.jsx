import { useContext, useEffect, useEffectEvent, useState } from 'react';
import { ShopContext } from '../Context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

function BestSellers() {
  const { products } = useContext(ShopContext);
  const [bestSellers, setBestSellers] = useState([]);
  function spawnBestSellers() {
    if (products && products.length > 0) {
      const productsCopy = structuredClone(products);
      let bestSellers = productsCopy.filter((item) => item.bestseller);
      bestSellers = bestSellers.slice(0, 5);
      return setBestSellers(bestSellers);
    }
  }

  useEffect(() => {
    spawnBestSellers();
    return;
  }, [products]);

  return (
    <>
      <section className="section">
        <Title text1={'best'} text2={'sellers'} />
        <h3 className="subtitle">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Adipisci et
          quod qui at dolores sint eveniet. Lorem ipsum dolor sit, amet
          consectetur adipisicing elit.
        </h3>
        <div className="img-grid">
          {bestSellers.map((item, index) => {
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

export default BestSellers;
