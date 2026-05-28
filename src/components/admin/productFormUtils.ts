import type { Product } from '../../data/products'

export type ProductFormValues = Omit<Product, 'images' | 'sizes' | 'image'> & {
  imageUrls: string[]
  sizesText: string
}

export const emptyProductForm = (): ProductFormValues => ({
  id: '',
  name: '',
  description: '',
  price: 0,
  category: 'tops',
  color: 'Black',
  imageUrls: [],
  badge: '',
  rating: 4.5,
  reviews: 0,
  sizesText: '',
})

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function getProductImageList(product?: Product): string[] {
  if (!product) return []
  const list: string[] = []
  const add = (url: string) => {
    const trimmed = url.trim()
    if (trimmed && !list.includes(trimmed)) list.push(trimmed)
  }
  add(product.image)
  product.images.forEach(add)
  return list
}

export function toProductForm(product?: Product): ProductFormValues {
  if (!product) return emptyProductForm()
  return {
    ...product,
    imageUrls: getProductImageList(product),
    badge: product.badge ?? '',
    sizesText: product.sizes?.join(', ') ?? '',
  }
}

export function fromProductForm(
  values: ProductFormValues,
  existing?: Product,
): Product {
  const imageUrls = values.imageUrls.map((u) => u.trim()).filter(Boolean)
  const sizes = values.sizesText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  const product: Product = {
    id: values.id.trim() || slugify(values.name),
    name: values.name.trim(),
    description: values.description.trim(),
    price: values.price,
    category: values.category,
    color: values.color.trim(),
    image: imageUrls[0] ?? '',
    images: imageUrls,
    rating: values.rating,
    reviews: values.reviews,
  }

  if (values.originalPrice && values.originalPrice > 0) {
    product.originalPrice = values.originalPrice
  }
  if (values.badge?.trim()) product.badge = values.badge.trim()
  if (sizes.length) product.sizes = sizes

  if (existing && existing.id === product.id) {
    return product
  }
  return product
}
