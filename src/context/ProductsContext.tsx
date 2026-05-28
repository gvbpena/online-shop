import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import seedProducts from '../data/products.json'
import {
  FILTER_COLORS,
  type Product,
  getProductSizes,
  searchProducts as searchProductsList,
  getRelatedProducts as getRelatedProductsList,
} from '../data/products'

const STORAGE_KEY = 'vault-products'

interface ProductsContextValue {
  products: Product[]
  isLoading: boolean
  isSaving: boolean
  addProduct: (product: Product) => void
  updateProduct: (id: string, product: Product) => void
  deleteProduct: (id: string) => void
  getProductById: (id: string) => Product | undefined
  searchProducts: (query: string) => Product[]
  getRelatedProducts: (productId: string, limit?: number) => Product[]
  getAllFilterSizes: () => string[]
  getAllFilterColors: () => string[]
  persistToJson: () => Promise<void>
  exportJson: () => void
  resetToSeed: () => void
}

const ProductsContext = createContext<ProductsContextValue | null>(null)

function loadFromStorage(): Product[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Product[]) : null
  } catch {
    return null
  }
}

function saveToStorage(products: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products, null, 2))
}

async function fetchProductsFromApi(): Promise<Product[] | null> {
  try {
    const res = await fetch('/api/products')
    if (!res.ok) return null
    return (await res.json()) as Product[]
  } catch {
    return null
  }
}

async function saveProductsToApi(products: Product[]): Promise<boolean> {
  try {
    const res = await fetch('/api/products', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(products, null, 2),
    })
    return res.ok
  } catch {
    return false
  }
}

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(
    () => loadFromStorage() ?? (seedProducts as Product[]),
  )
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const fromApi = await fetchProductsFromApi()
      if (cancelled) return
      if (fromApi?.length) {
        setProducts(fromApi)
        saveToStorage(fromApi)
      } else {
        const stored = loadFromStorage()
        if (stored?.length) setProducts(stored)
      }
      setIsLoading(false)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const persist = useCallback(async (next: Product[]) => {
    saveToStorage(next)
    setIsSaving(true)
    await saveProductsToApi(next)
    setIsSaving(false)
  }, [])

  const applyProducts = useCallback(
    (next: Product[]) => {
      setProducts(next)
      void persist(next)
    },
    [persist],
  )

  const addProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => {
        const next = [...prev, product]
        void persist(next)
        return next
      })
    },
    [persist],
  )

  const updateProduct = useCallback(
    (id: string, product: Product) => {
      setProducts((prev) => {
        const next = prev.map((p) => (p.id === id ? product : p))
        void persist(next)
        return next
      })
    },
    [persist],
  )

  const deleteProduct = useCallback(
    (id: string) => {
      setProducts((prev) => {
        const next = prev.filter((p) => p.id !== id)
        void persist(next)
        return next
      })
    },
    [persist],
  )

  const getProductById = useCallback(
    (id: string) => products.find((p) => p.id === id),
    [products],
  )

  const searchProducts = useCallback(
    (query: string) => searchProductsList(products, query),
    [products],
  )

  const getRelatedProducts = useCallback(
    (productId: string, limit = 4) =>
      getRelatedProductsList(products, productId, limit),
    [products],
  )

  const getAllFilterSizes = useCallback(() => {
    const sizes = new Set<string>()
    products.forEach((p) => getProductSizes(p).forEach((s) => sizes.add(s)))
    const sizeOrder = [
      'US S',
      'US M',
      'US L',
      'US XL',
      'US XXL',
      'One Size',
    ]
    const ordered = sizeOrder.filter((s) => sizes.has(s))
    const extras = [...sizes]
      .filter((s) => !sizeOrder.includes(s))
      .sort()
    return [...ordered, ...extras]
  }, [products])

  const getAllFilterColors = useCallback(() => {
    const used = new Set(products.map((p) => p.color))
    return FILTER_COLORS.filter((c) => used.has(c))
  }, [products])

  const persistToJson = useCallback(async () => {
    setIsSaving(true)
    const ok = await saveProductsToApi(products)
    setIsSaving(false)
    if (!ok) {
      throw new Error('Could not save to products.json. Run the dev server locally.')
    }
  }, [products])

  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(products, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'products.json'
    a.click()
    URL.revokeObjectURL(url)
  }, [products])

  const resetToSeed = useCallback(() => {
    applyProducts(seedProducts as Product[])
  }, [applyProducts])

  const value = useMemo(
    () => ({
      products,
      isLoading,
      isSaving,
      addProduct,
      updateProduct,
      deleteProduct,
      getProductById,
      searchProducts,
      getRelatedProducts,
      getAllFilterSizes,
      getAllFilterColors,
      persistToJson,
      exportJson,
      resetToSeed,
    }),
    [
      products,
      isLoading,
      isSaving,
      addProduct,
      updateProduct,
      deleteProduct,
      getProductById,
      searchProducts,
      getRelatedProducts,
      getAllFilterSizes,
      getAllFilterColors,
      persistToJson,
      exportJson,
      resetToSeed,
    ],
  )

  return (
    <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
  )
}

export function useProducts() {
  const ctx = useContext(ProductsContext)
  if (!ctx) throw new Error('useProducts must be used within ProductsProvider')
  return ctx
}
