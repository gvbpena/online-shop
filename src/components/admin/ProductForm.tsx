import { useState } from 'react'
import {
  Button,
  Group,
  NumberInput,
  Select,
  Text,
  Textarea,
  TextInput,
} from '@mantine/core'
import { categories, type Product } from '../../data/products'
import {
  fromProductForm,
  slugify,
  toProductForm,
  type ProductFormValues,
} from './productFormUtils'
import { ProductImageEditor } from './ProductImageEditor'

interface ProductFormProps {
  product?: Product
  existingIds: string[]
  onSubmit: (product: Product, previousId?: string) => void
  onCancel: () => void
}

export function ProductForm({
  product,
  existingIds,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const isEdit = !!product
  const [form, setForm] = useState<ProductFormValues>(() => toProductForm(product))
  const [error, setError] = useState<string | null>(null)

  const categoryOptions = categories
    .filter((c) => c.id !== 'all')
    .map((c) => ({ value: c.id, label: c.label }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!form.name.trim()) {
      setError('Name is required')
      return
    }
    if (form.price <= 0) {
      setError('Price must be greater than 0')
      return
    }
    if (form.imageUrls.length === 0) {
      setError('Add at least one product image')
      return
    }

    const id = form.id.trim() || slugify(form.name)
    const idTaken = existingIds.includes(id) && (!isEdit || product?.id !== id)
    if (idTaken) {
      setError('This product ID already exists')
      return
    }

    const next = fromProductForm({ ...form, id }, product)
    onSubmit(next, product?.id)
  }

  return (
    <form onSubmit={handleSubmit} className="admin-product-form">
      {error && (
        <div className="admin-product-form__error">
          <Text size="sm" c="red" fw={500}>
            {error}
          </Text>
        </div>
      )}

      <div className="admin-product-form__grid">
        <section className="admin-product-form__images vercel-panel">
          <ProductImageEditor
            imageUrls={form.imageUrls}
            onChange={(imageUrls) => setForm((f) => ({ ...f, imageUrls }))}
          />
        </section>

        <section className="admin-product-form__details vercel-panel">
          <Text size="sm" fw={600} className="font-display admin-product-form__section-title">
            Product details
          </Text>

          <div className="admin-fields-grid">
            <TextInput
              className="admin-fields-grid__span-2"
              label="Name"
              required
              value={form.name}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  name: e.currentTarget.value,
                  id: isEdit ? f.id : slugify(e.currentTarget.value),
                }))
              }
            />
            <TextInput
              label="ID (slug)"
              description="Used in URLs"
              value={form.id}
              onChange={(e) =>
                setForm((f) => ({ ...f, id: e.currentTarget.value }))
              }
            />
            <TextInput
              label="Badge"
              placeholder="New Drop, Sale…"
              value={form.badge ?? ''}
              onChange={(e) =>
                setForm((f) => ({ ...f, badge: e.currentTarget.value }))
              }
            />

            <Textarea
              className="admin-fields-grid__full"
              label="Description"
              minRows={4}
              autosize
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.currentTarget.value }))
              }
            />

            <NumberInput
              label="Price ($)"
              min={0}
              required
              value={form.price}
              onChange={(v) =>
                setForm((f) => ({ ...f, price: Number(v) || 0 }))
              }
            />
            <NumberInput
              label="Original price ($)"
              description="Optional sale price"
              min={0}
              value={form.originalPrice ?? ''}
              onChange={(v) =>
                setForm((f) => ({
                  ...f,
                  originalPrice: v === '' ? undefined : Number(v),
                }))
              }
            />
            <Select
              label="Category"
              data={categoryOptions}
              value={form.category}
              onChange={(v) =>
                setForm((f) => ({
                  ...f,
                  category: (v ?? 'tops') as Product['category'],
                }))
              }
            />
            <TextInput
              label="Color"
              value={form.color}
              onChange={(e) =>
                setForm((f) => ({ ...f, color: e.currentTarget.value }))
              }
            />
            <NumberInput
              label="Rating"
              min={0}
              max={5}
              step={0.1}
              decimalScale={1}
              value={form.rating}
              onChange={(v) =>
                setForm((f) => ({ ...f, rating: Number(v) || 0 }))
              }
            />
            <NumberInput
              label="Reviews"
              min={0}
              value={form.reviews}
              onChange={(v) =>
                setForm((f) => ({ ...f, reviews: Number(v) || 0 }))
              }
            />
            <TextInput
              className="admin-fields-grid__full"
              label="Sizes"
              description="Comma-separated, e.g. US S, US M, US L"
              value={form.sizesText ?? ''}
              onChange={(e) =>
                setForm((f) => ({ ...f, sizesText: e.currentTarget.value }))
              }
            />
          </div>
        </section>
      </div>

      <div className="admin-product-form__footer vercel-panel">
        <Group justify="flex-end" gap="sm">
          <Button variant="subtle" color="gray" type="button" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" color="dark" size="md">
            {isEdit ? 'Save changes' : 'Create product'}
          </Button>
        </Group>
      </div>
    </form>
  )
}
