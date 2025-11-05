import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../Context/ShopContext';

function ProductItem({ id, image, name, price }) {
  const { currency } = useContext(ShopContext);
  return (
    <>
      <Link className="product-item" to={`/product/${id}`}>
        <div className="product-img-holder">
          <img src={image[0]} alt="" />
        </div>
        <p>{name}</p>
        <p>
          {currency}
          {price}
        </p>
      </Link>
    </>
  );
}

export default ProductItem;
