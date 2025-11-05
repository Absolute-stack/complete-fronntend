import './Collection.css';
import SearchBox from '../Components/SearchBar';
import Title from '../Components/Title';
import Title2 from '../Components/Title2';
import { use, useContext, useEffect, useState } from 'react';
import { ShopContext } from '../Context/ShopContext';
import ProductItem from '../Components/ProductItem';
import RelatedProducts from '../Components/RelatedProducts';

function Collection() {
  const { products } = useContext(ShopContext);
  const [product, setProduct] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sort, setSort] = useState('');
  const [search, setsearch] = useState('');
  function sortByCategory(e) {
    const value = e.target.value;
    if (category.includes(value)) {
      setCategory((prevArr) => prevArr.filter((item) => item !== value));
    } else {
      setCategory((prevArr) => [...prevArr, value]);
    }
  }

  function sortByType(e) {
    const value = e.target.value;
    if (subCategory.includes(value)) {
      setSubCategory((prevArr) => prevArr.filter((item) => item !== value));
    } else {
      setSubCategory((prevArr) => [...prevArr, value]);
    }
  }

  function sortByPrice(e) {
    setSort(e.target.value);
  }

  function sortBySearch(e) {
    const value = e.target.value;
    setsearch(value);
  }

  function applyFilter() {
    let productsCopy = structuredClone(products);

    if (search.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
      setProduct(productsCopy);
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes(item.category)
      );
      setProduct(productsCopy);
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategory.includes(item.subCategory)
      );
      setProduct(productsCopy);
    }

    if (sort === 'low-high') {
      productsCopy = productsCopy.sort((a, b) => a.price - b.price);
      setProduct(productsCopy);
    }

    if (sort === 'high-low') {
      productsCopy = productsCopy.sort((a, b) => b.price - a.price);
      setProduct(productsCopy);
    }

    return setProduct(productsCopy);
  }

  useEffect(() => {
    applyFilter();
    return;
  }, [products, category, subCategory, sort, search]);
  return (
    <>
      <SearchBox onInput={sortBySearch} inputText={search} />
      <section className="section collection">
        <div className="collection-sidebar">
          <h2 className="upper">Filter</h2>
          <div className="filter-wrapper">
            <h3>Categories</h3>
            <div
              onClick={sortByCategory}
              className="flex gap-05 checkbox-wrapper-12"
            >
              <div className="cbx">
                <input id="men" type="checkbox" value="Men" />
                <label htmlFor="men"></label>
                <svg width="15" height="14" viewBox="0 0 15 14" fill="none">
                  <path d="M2 8.36364L6.23077 12L13 2"></path>
                </svg>
              </div>
              <p>Men</p>

              <svg xmlns="http://www.w3.org/2000/svg" version="1.1">
                <defs>
                  <filter id="goo-12">
                    <feGaussianBlur
                      in="SourceGraphic"
                      stdDeviation="4"
                      result="blur"
                    ></feGaussianBlur>
                    <feColorMatrix
                      in="blur"
                      mode="matrix"
                      values="1 0 0 0 0  
                  0 1 0 0 0  
                  0 0 1 0 0  
                  0 0 0 22 -7"
                      result="goo-12"
                    ></feColorMatrix>
                    <feBlend in="SourceGraphic" in2="goo-12"></feBlend>
                  </filter>
                </defs>
              </svg>
            </div>
            <div
              onClick={sortByCategory}
              className="flex gap-05 checkbox-wrapper-12"
            >
              <div className="cbx">
                <input id="Women" type="checkbox" value="Women" />
                <label htmlFor="Women"></label>
                <svg width="15" height="14" viewBox="0 0 15 14" fill="none">
                  <path d="M2 8.36364L6.23077 12L13 2"></path>
                </svg>
              </div>
              <p>Women</p>

              <svg xmlns="http://www.w3.org/2000/svg" version="1.1">
                <defs>
                  <filter id="goo-12">
                    <feGaussianBlur
                      in="SourceGraphic"
                      stdDeviation="4"
                      result="blur"
                    ></feGaussianBlur>
                    <feColorMatrix
                      in="blur"
                      mode="matrix"
                      values="1 0 0 0 0  
                  0 1 0 0 0  
                  0 0 1 0 0  
                  0 0 0 22 -7"
                      result="goo-12"
                    ></feColorMatrix>
                    <feBlend in="SourceGraphic" in2="goo-12"></feBlend>
                  </filter>
                </defs>
              </svg>
            </div>
            <div
              onClick={sortByCategory}
              className="flex gap-05 checkbox-wrapper-12"
            >
              <div className="cbx">
                <input id="Kids" type="checkbox" value="Kids" />
                <label htmlFor="Kids"></label>
                <svg width="15" height="14" viewBox="0 0 15 14" fill="none">
                  <path d="M2 8.36364L6.23077 12L13 2"></path>
                </svg>
              </div>
              <p>Kids</p>

              <svg xmlns="http://www.w3.org/2000/svg" version="1.1">
                <defs>
                  <filter id="goo-12">
                    <feGaussianBlur
                      in="SourceGraphic"
                      stdDeviation="4"
                      result="blur"
                    ></feGaussianBlur>
                    <feColorMatrix
                      in="blur"
                      mode="matrix"
                      values="1 0 0 0 0  
                  0 1 0 0 0  
                  0 0 1 0 0  
                  0 0 0 22 -7"
                      result="goo-12"
                    ></feColorMatrix>
                    <feBlend in="SourceGraphic" in2="goo-12"></feBlend>
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
          <div className="filter-wrapper">
            <h3>TYPE</h3>
            <div
              onClick={sortByType}
              className="flex gap-05 checkbox-wrapper-12"
            >
              <div className="cbx">
                <input id="Topwear" type="checkbox" value="Topwear" />
                <label htmlFor="Topwear"></label>
                <svg width="15" height="14" viewBox="0 0 15 14" fill="none">
                  <path d="M2 8.36364L6.23077 12L13 2"></path>
                </svg>
              </div>
              <p>Topwear</p>

              <svg xmlns="http://www.w3.org/2000/svg" version="1.1">
                <defs>
                  <filter id="goo-12">
                    <feGaussianBlur
                      in="SourceGraphic"
                      stdDeviation="4"
                      result="blur"
                    ></feGaussianBlur>
                    <feColorMatrix
                      in="blur"
                      mode="matrix"
                      values="1 0 0 0 0  
                  0 1 0 0 0  
                  0 0 1 0 0  
                  0 0 0 22 -7"
                      result="goo-12"
                    ></feColorMatrix>
                    <feBlend in="SourceGraphic" in2="goo-12"></feBlend>
                  </filter>
                </defs>
              </svg>
            </div>
            <div
              onClick={sortByType}
              className="flex gap-05 checkbox-wrapper-12"
            >
              <div className="cbx">
                <input id="Bottomwear" type="checkbox" value="Bottomwear" />
                <label htmlFor="Bottomwear"></label>
                <svg width="15" height="14" viewBox="0 0 15 14" fill="none">
                  <path d="M2 8.36364L6.23077 12L13 2"></path>
                </svg>
              </div>
              <p>Bottomwear</p>

              <svg xmlns="http://www.w3.org/2000/svg" version="1.1">
                <defs>
                  <filter id="goo-12">
                    <feGaussianBlur
                      in="SourceGraphic"
                      stdDeviation="4"
                      result="blur"
                    ></feGaussianBlur>
                    <feColorMatrix
                      in="blur"
                      mode="matrix"
                      values="1 0 0 0 0  
                  0 1 0 0 0  
                  0 0 1 0 0  
                  0 0 0 22 -7"
                      result="goo-12"
                    ></feColorMatrix>
                    <feBlend in="SourceGraphic" in2="goo-12"></feBlend>
                  </filter>
                </defs>
              </svg>
            </div>
            <div
              onClick={sortByType}
              className="flex gap-05 checkbox-wrapper-12"
            >
              <div className="cbx">
                <input id="Winterwear" type="checkbox" value="Winterwear" />
                <label htmlFor="Winterwear"></label>
                <svg width="15" height="14" viewBox="0 0 15 14" fill="none">
                  <path d="M2 8.36364L6.23077 12L13 2"></path>
                </svg>
              </div>
              <p>Winterwear</p>

              <svg xmlns="http://www.w3.org/2000/svg" version="1.1">
                <defs>
                  <filter id="goo-12">
                    <feGaussianBlur
                      in="SourceGraphic"
                      stdDeviation="4"
                      result="blur"
                    ></feGaussianBlur>
                    <feColorMatrix
                      in="blur"
                      mode="matrix"
                      values="1 0 0 0 0  
                  0 1 0 0 0  
                  0 0 1 0 0  
                  0 0 0 22 -7"
                      result="goo-12"
                    ></feColorMatrix>
                    <feBlend in="SourceGraphic" in2="goo-12"></feBlend>
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div className="collection-main">
          <div className="top flex-sb">
            <Title2 text1="all" text2="collections" />
            <select onChange={sortByPrice} className="collection-select cap">
              <option value="relevant">sort by:relevance</option>
              <option value="low-high">sort by:low-high</option>
              <option value="high-low">sort by:high-low</option>
            </select>
          </div>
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
        </div>
      </section>
    </>
  );
}

export default Collection;
