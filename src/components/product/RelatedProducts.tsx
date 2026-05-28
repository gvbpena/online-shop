import { Link } from 'react-router-dom'
import { Title } from '@mantine/core'
import { useProducts } from '../../context/ProductsContext'
import { ProductCard } from './ProductCard'

interface RelatedProductsProps {
  productId: string
}

export function RelatedProducts({ productId }: RelatedProductsProps) {
  const { getRelatedProducts } = useProducts()
  const related = getRelatedProducts(productId, 4)
  if (related.length === 0) return null

  return (
    <section className="product-related-section">
      <Title order={2} className="product-section-title mb-5">
        You may also like
      </Title>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {related.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-6 text-center">
        <Link
          to="/shop"
          className="text-sm font-medium text-link-accent hover:underline"
        >
          View all products
        </Link>
      </div>
    </section>
  )
}
