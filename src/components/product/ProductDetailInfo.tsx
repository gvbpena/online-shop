import { Accordion, Text } from '@mantine/core'
import {
  IconTruck,
  IconShieldCheck,
  IconRuler,
  IconSparkles,
} from '@tabler/icons-react'
import type { Product } from '../../data/products'
import {
  getProductHighlights,
  getProductSpecs,
} from '../../data/products'

interface ProductDetailInfoProps {
  product: Product
  className?: string
}

export function ProductDetailInfo({ product, className = '' }: ProductDetailInfoProps) {
  const specs = getProductSpecs(product)
  const highlights = getProductHighlights(product)

  return (
    <div className={`product-detail-info ${className}`.trim()}>
      <Accordion
        variant="separated"
        radius="md"
        defaultValue={['description', 'details']}
        multiple
        classNames={{
          item: 'product-detail-accordion-item',
          control: 'product-detail-accordion-control',
          label: 'product-detail-accordion-label',
          content: 'product-detail-accordion-content',
        }}
      >
        <Accordion.Item value="description">
          <Accordion.Control icon={<IconSparkles size={16} stroke={1.5} />}>
            Description
          </Accordion.Control>
          <Accordion.Panel>
            <Text size="sm" className="leading-relaxed text-muted">
              {product.description}
            </Text>
            <ul className="mt-3 space-y-1.5 ps-4">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="list-disc text-sm leading-snug text-muted marker:text-cyan-dark"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="details">
          <Accordion.Control icon={<IconRuler size={16} stroke={1.5} />}>
            Product details
          </Accordion.Control>
          <Accordion.Panel>
            <dl className="product-spec-grid">
              {specs.map(({ label, value }) => (
                <div key={label} className="product-spec-row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="shipping">
          <Accordion.Control icon={<IconTruck size={16} stroke={1.5} />}>
            Shipping & returns
          </Accordion.Control>
          <Accordion.Panel>
            <ul className="space-y-2.5 text-sm text-muted">
              <li className="flex gap-2.5">
                <IconTruck size={16} className="mt-0.5 shrink-0 text-ink" stroke={1.5} />
                <span>
                  <strong className="font-medium text-ink">Free shipping</strong> on
                  orders over $100 · standard delivery 3–5 business days
                </span>
              </li>
              <li className="flex gap-2.5">
                <IconShieldCheck size={16} className="mt-0.5 shrink-0 text-ink" stroke={1.5} />
                <span>
                  <strong className="font-medium text-ink">14-day returns</strong> — tags
                  attached, unworn condition
                </span>
              </li>
            </ul>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </div>
  )
}
