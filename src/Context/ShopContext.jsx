import { createContext } from 'react';
import { products } from '../assets/assets';
import { useState } from 'react';
export const ShopContext = createContext();

function ShopContextProvider(props) {
  const currency = ' GH₵';
  const delivery_fee = 10;
  const [showSearch, setShowSearch] = useState(false);

  function toggleSearch() {
    return setShowSearch(!showSearch);
  }

  const value = {
    products,
    currency,
    delivery_fee,
    showSearch,
    setShowSearch,
    toggleSearch,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
}

export default ShopContextProvider;
