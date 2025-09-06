import React, { useState } from 'react';
import { CartProvider } from './Marketplace';
import Marketplace from './Marketplace';

export default function App() {
  const [openCart, setOpenCart] = useState(false);

  return (
    <CartProvider>
      <Marketplace openCart={openCart} setOpenCart={setOpenCart} />
    </CartProvider>
  );
}
