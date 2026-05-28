import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Loader, Text, Title } from '@mantine/core'
import { appNotify } from '../../utils/appNotify'
import { useProducts } from '../../context/ProductsContext'
import { ProductForm } from '../../components/admin/ProductForm'
import type { Product } from '../../data/products'

export function AdminProductFormPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { products, isLoading, getProductById, addProduct, updateProduct } =
    useProducts()

  const isEdit = Boolean(id)
  const product = isEdit && id ? getProductById(id) : undefined

  const handleSubmit = (next: Product, previousId?: string) => {
    if (previousId) {
      updateProduct(previousId, next)
      appNotify({
        title: 'Product updated',
        message: next.name,
        color: 'green',
      })
    } else {
      addProduct(next)
      appNotify({
        title: 'Product created',
        message: next.name,
        color: 'green',
      })
    }
    navigate('/admin/products')
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader color="dark" type="dots" />
      </div>
    )
  }

  if (isEdit && !product) {
    return <Navigate to="/admin/products" replace />
  }

  return (
    <div className="admin-page mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-eyebrow mb-1">
          {isEdit ? 'Edit listing' : 'New listing'}
        </p>
        <Title order={1} className="font-display text-2xl sm:text-3xl">
          {isEdit ? product!.name : 'Add product'}
        </Title>
        <Text size="sm" className="mt-1 text-muted">
          {isEdit
            ? 'Update details and save to sync your catalog.'
            : 'Fill in the details below to add a new item.'}
        </Text>
      </div>

      <ProductForm
        product={product}
        existingIds={products.map((p) => p.id)}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/admin/products')}
      />
    </div>
  )
}
