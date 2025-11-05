import { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../Context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

function RelatedProducts({ category, subCategory }) {
  const { products } = useContext(ShopContext);
  const [product, setProduct] = useState([]);
  function spawnRelatedProducts() {
    if (products && products.length > 0) {
      let productsCopy = structuredClone(products);
      console.log(productsCopy);
      productsCopy = productsCopy.filter(
        (item) => item.category === category && item.subCategory === subCategory
      );
      return setProduct(productsCopy);
    }
  }

  useEffect(() => {
    spawnRelatedProducts();
    return;
  }, [products]);

  return (
    <>
      <section className="section">
        <Title text1="related" text2="products" />
        <h3 className="subtitle">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem veniam
          ipsa quaerat tenetur delectus incidunt aspernatur nam aliquam!
        </h3>
        <div className="img-grid">
          {product.map((item, index) => {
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

export default RelatedProducts;
