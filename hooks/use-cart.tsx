"use client"

import { useState, useEffect, useCallback } from "react"

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
  color?: string
  size?: string
  sellerId?: string
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
}

const STORAGE_KEY = "ranaartcart_cart"
const CART_EVENT = "ranaartcart_cart_updated"

function readCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return []
  const savedCart = localStorage.getItem(STORAGE_KEY)
  if (!savedCart) return []
  try {
    const parsed = JSON.parse(savedCart)
    return Array.isArray(parsed) ? parsed : []
  } catch (e) {
    console.error("Failed to load cart:", e)
    return []
  }
}

export function useCart(): CartContextType {
  const [items, setItems] = useState<CartItem[]>([])

  // Load cart from localStorage on mount and subscribe to updates across components
  useEffect(() => {
    setItems(readCartFromStorage())

    const syncCart = () => {
      setItems(readCartFromStorage())
    }

    window.addEventListener(CART_EVENT, syncCart)
    window.addEventListener("storage", syncCart)
    return () => {
      window.removeEventListener(CART_EVENT, syncCart)
      window.removeEventListener("storage", syncCart)
    }
  }, [])

  const persistAndBroadcast = useCallback((nextItems: CartItem[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems))
    window.dispatchEvent(new Event(CART_EVENT))
  }, [])

  const addItem = useCallback((newItem: CartItem) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === newItem.id)
      const nextItems = existingItem
        ? prevItems.map((item) =>
            item.id === newItem.id ? { ...item, quantity: item.quantity + newItem.quantity } : item,
          )
        : [...prevItems, newItem]
      persistAndBroadcast(nextItems)
      return nextItems
    })
  }, [persistAndBroadcast])

  const removeItem = useCallback((id: string) => {
    setItems((prevItems) => {
      const nextItems = prevItems.filter((item) => item.id !== id)
      persistAndBroadcast(nextItems)
      return nextItems
    })
  }, [persistAndBroadcast])

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((prevItems) => {
      const nextItems = prevItems.map((item) => (item.id === id ? { ...item, quantity } : item))
      persistAndBroadcast(nextItems)
      return nextItems
    })
  }, [persistAndBroadcast])

  const clearCart = useCallback(() => {
    setItems([])
    persistAndBroadcast([])
  }, [persistAndBroadcast])

  return { items, addItem, removeItem, updateQuantity, clearCart }
}
