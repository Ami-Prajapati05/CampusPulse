import React, { createContext, useState } from 'react'

export const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [selectedTier, setSelectedTier] = useState(null)
  const [quantity, setQuantity] = useState(1)

  const selectTier = (tier) => { setSelectedTier(tier); setQuantity(1) }
  const clearCart = () => { setSelectedTier(null); setQuantity(1) }

  return (
    <CartContext.Provider value={{ selectedTier, quantity, setQuantity, selectTier, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}