import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { cartItemKey, type Product } from '../data/products'
import { useProducts } from './ProductsContext'

const STORAGE_KEY = 'vault-cart'

export interface CartItem {
  product: Product
  quantity: number
  size: string
}

interface StoredItem {
  productId: string
  quantity: number
  size: string
}

interface CartContextValue {
  items: CartItem[]
  itemCount: number
  subtotal: number
  addItem: (product: Product, quantity?: number, size?: string) => void
  removeItem: (productId: string, size: string) => void
  updateQuantity: (productId: string, size: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function hydrateCart(stored: StoredItem[], resolve: (id: string) => Product | undefined): CartItem[] {
  return stored
    .map((row) => {
      const product = resolve(row.productId)
      if (!product || row.quantity < 1) return null
      return {
        product,
        quantity: row.quantity,
        size: row.size,
      } satisfies CartItem
    })
    .filter((i): i is CartItem => i !== null)
}

function loadFromStorage(resolve: (id: string) => Product | undefined): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const stored = JSON.parse(raw) as StoredItem[]
    return hydrateCart(stored, resolve)
  } catch {
    return []
  }
}

function saveToStorage(items: CartItem[]) {
  const stored: StoredItem[] = items.map((i) => ({
    productId: i.product.id,
    quantity: i.quantity,
    size: i.size,
  }))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stored))
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { getProductById } = useProducts()
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    setItems(loadFromStorage(getProductById))
  }, [getProductById])

  useEffect(() => {
    saveToStorage(items)
  }, [items])

  useEffect(() => {
    setItems((prev) =>
      prev
        .map((item) => {
          const product = getProductById(item.product.id)
          return product ? { ...item, product } : null
        })
        .filter((i): i is CartItem => i !== null),
    )
  }, [getProductById])

  const addItem = useCallback(
    (product: Product, quantity = 1, size = 'M') => {
      setItems((prev) => {
        const key = cartItemKey(product.id, size)
        const existing = prev.find(
          (i) => cartItemKey(i.product.id, i.size) === key,
        )
        if (existing) {
          return prev.map((i) =>
            cartItemKey(i.product.id, i.size) === key
              ? { ...i, quantity: i.quantity + quantity }
              : i,
          )
        }
        return [...prev, { product, quantity, size }]
      })
    },
    [],
  )

  const removeItem = useCallback((productId: string, size: string) => {
    const key = cartItemKey(productId, size)
    setItems((prev) =>
      prev.filter((i) => cartItemKey(i.product.id, i.size) !== key),
    )
  }, [])

  const updateQuantity = useCallback(
    (productId: string, size: string, quantity: number) => {
      const key = cartItemKey(productId, size)
      if (quantity < 1) {
        setItems((prev) =>
          prev.filter((i) => cartItemKey(i.product.id, i.size) !== key),
        )
        return
      }
      setItems((prev) =>
        prev.map((i) =>
          cartItemKey(i.product.id, i.size) === key ? { ...i, quantity } : i,
        ),
      )
    },
    [],
  )

  const clearCart = useCallback(() => setItems([]), [])

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  )

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items],
  )

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [items, itemCount, subtotal, addItem, removeItem, updateQuantity, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
