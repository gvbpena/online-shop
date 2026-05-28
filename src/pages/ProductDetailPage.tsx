import { useEffect, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Badge, Button, Group, NumberInput, Text, Breadcrumbs, Anchor, Divider } from "@mantine/core";
import { IconStar, IconTruck, IconShieldCheck, IconShoppingCart, IconArrowLeft, IconTag } from "@tabler/icons-react";
import { getProductSizes, formatPrice, getCategoryLabel } from "../data/products";
import { useProducts } from "../context/ProductsContext";
import { useCart } from "../context/CartContext";
import { appNotify } from "../utils/appNotify";
import { ProductGallery } from "../components/product/ProductGallery";
import { RelatedProducts } from "../components/product/RelatedProducts";
import { ProductReviews } from "../components/product/ProductReviews";
import { ProductDetailInfo } from "../components/product/ProductDetailInfo";
import { getReviewsByProductId } from "../data/reviews";

function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
    return (
        <>
            {Array.from({ length: 5 }).map((_, i) => (
                <IconStar key={i} size={size} className={i < Math.floor(rating) ? "fill-ink text-ink" : "text-border"} aria-hidden />
            ))}
        </>
    );
}

export function ProductDetailPage() {
    const { id } = useParams<{ id: string }>();
    const { getProductById } = useProducts();
    const product = id ? getProductById(id) : undefined;
    const { addItem } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState("");

    useEffect(() => {
        if (product) {
            const sizes = getProductSizes(product);
            setSelectedSize(sizes[Math.min(1, sizes.length - 1)] ?? "");
        }
    }, [product?.id]);

    if (!product) return <Navigate to="/shop" replace />;

    const sizes = getProductSizes(product);
    const productReviews = getReviewsByProductId(product.id);
    const savings = product.originalPrice != null ? product.originalPrice - product.price : null;
    const savingsPercent = savings != null && product.originalPrice ? Math.round((savings / product.originalPrice) * 100) : null;

    const handleAddToCart = () => {
        addItem(product, quantity, selectedSize);
        appNotify({
            title: "Added to cart",
            message: `${quantity} × ${product.name} (${selectedSize})`,
            color: "green",
        });
    };

    return (
        <article className="product-detail-page safe-bottom mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
            <nav className="mb-4 flex flex-wrap items-center gap-3" aria-label="Product navigation">
                <Button component={Link} to="/shop" variant="subtle" color="gray" size="xs" leftSection={<IconArrowLeft size={14} />} className="-ms-2 h-8">
                    Back
                </Button>
                <Breadcrumbs separator="›" className="product-breadcrumbs flex-1" styles={{ separator: { marginInline: 6 } }}>
                    <Anchor component={Link} to="/" size="xs" c="dimmed">
                        Home
                    </Anchor>
                    <Anchor component={Link} to="/shop" size="xs" c="dimmed">
                        Shop
                    </Anchor>
                    <Text size="xs" lineClamp={1} className="max-w-[12rem] sm:max-w-xs">
                        {product.name}
                    </Text>
                </Breadcrumbs>
            </nav>

            <div className="product-detail-grid">
                <div className="product-detail-media">
                    <div className="product-detail-gallery-sticky">
                        <ProductGallery
                            images={product.images.length > 0 ? product.images : [product.image]}
                            productName={product.name}
                        />
                    </div>
                </div>

                <aside className="product-detail-buy" aria-label="Purchase options">
                    <header className="product-detail-header">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                            {product.badge && (
                                <Badge size="sm" color="dark" variant="light" radius="sm">
                                    {product.badge}
                                </Badge>
                            )}
                            <span className="text-eyebrow">{getCategoryLabel(product.category)}</span>
                        </div>

                        <h1 className="font-display text-balance text-xl font-semibold leading-tight tracking-tight text-ink sm:text-2xl">{product.name}</h1>

                        <div
                            className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1"
                            role="img"
                            aria-label={`Rated ${product.rating} out of 5, ${product.reviews} reviews`}
                        >
                            <Group gap={4} wrap="nowrap">
                                <StarRating rating={product.rating} />
                            </Group>
                            <Text size="xs" c="dimmed" className="tabular-nums">
                                {product.rating.toFixed(1)}
                            </Text>
                            <Text size="xs" c="dimmed" aria-hidden>
                                ·
                            </Text>
                            <Text size="xs" c="dimmed" className="tabular-nums">
                                {new Intl.NumberFormat("en-US").format(product.reviews)} reviews
                            </Text>
                        </div>
                    </header>

                    <div className="product-price-block">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                            <Text component="span" className="text-xl font-semibold tabular-nums tracking-tight text-ink sm:text-2xl">
                                {formatPrice(product.price)}
                            </Text>
                            {product.originalPrice != null && (
                                <Text component="span" size="sm" c="dimmed" td="line-through" className="tabular-nums">
                                    {formatPrice(product.originalPrice)}
                                </Text>
                            )}
                            {savingsPercent != null && savingsPercent > 0 && (
                                <Badge size="sm" variant="light" color="red" leftSection={<IconTag size={12} />} className="tabular-nums">
                                    Save {savingsPercent}%
                                </Badge>
                            )}
                        </div>
                        <Text size="xs" c="dimmed" mt={4}>
                            Price includes tax where applicable · USD
                        </Text>
                    </div>

                    <Text size="sm" className="leading-relaxed text-muted">
                        {product.description}
                    </Text>

                    <dl className="product-meta-chips">
                        <div>
                            <dt>Color</dt>
                            <dd>
                                <span
                                    className="product-color-swatch"
                                    style={{
                                        background:
                                            product.color === "White"
                                                ? "#f5f5f5"
                                                : product.color === "Gold"
                                                  ? "#d4af37"
                                                  : product.color === "Olive"
                                                    ? "#6b7c4a"
                                                    : product.color === "Blue" || product.color === "Navy"
                                                      ? product.color === "Navy"
                                                          ? "#1e3a5f"
                                                          : "#3b5998"
                                                      : "#171717",
                                    }}
                                    aria-hidden
                                />
                                {product.color}
                            </dd>
                        </div>
                        <div>
                            <dt>Category</dt>
                            <dd>{getCategoryLabel(product.category)}</dd>
                        </div>
                    </dl>

                    <Divider className="my-1" color="var(--color-border)" />

                    <section aria-labelledby="size-label">
                        <Text id="size-label" size="xs" fw={600} mb={8} className="uppercase tracking-wide">
                            Size <span className="text-hot">*</span>
                        </Text>
                        <Group gap={6} role="radiogroup" aria-labelledby="size-label">
                            {sizes.map((size) => (
                                <Button
                                    key={size}
                                    variant={selectedSize === size ? "filled" : "outline"}
                                    color={selectedSize === size ? "dark" : "gray"}
                                    radius="md"
                                    size="xs"
                                    role="radio"
                                    aria-checked={selectedSize === size}
                                    onClick={() => setSelectedSize(size)}
                                    className="min-w-[2.5rem] px-3 font-medium"
                                >
                                    {size}
                                </Button>
                            ))}
                        </Group>
                    </section>

                    <section className="product-purchase-row" aria-labelledby="qty-label">
                        <div>
                            <Text id="qty-label" size="xs" fw={600} mb={6} className="uppercase tracking-wide">
                                Qty
                            </Text>
                            <NumberInput
                                value={quantity}
                                onChange={(v) => setQuantity(typeof v === "number" ? v : 1)}
                                min={1}
                                max={10}
                                w={88}
                                size="xs"
                                radius="md"
                                aria-labelledby="qty-label"
                            />
                        </div>
                        <div className="flex flex-1 flex-col gap-2 sm:flex-row">
                            <Button
                                size="sm"
                                color="dark"
                                radius="md"
                                fullWidth
                                leftSection={<IconShoppingCart size={16} />}
                                onClick={handleAddToCart}
                                className="font-medium"
                            >
                                Add to cart
                            </Button>
                            <Button component={Link} to="/cart" size="sm" variant="outline" color="gray" radius="md" fullWidth>
                                View bag
                            </Button>
                        </div>
                    </section>

                    <ul className="product-trust-list">
                        <li>
                            <IconTruck size={16} stroke={1.5} aria-hidden />
                            <span>
                                <strong>Free shipping</strong> over $100 · 3–5 days
                            </span>
                        </li>
                        <li>
                            <IconShieldCheck size={16} stroke={1.5} aria-hidden />
                            <span>
                                <strong>14-day returns</strong> · unworn with tags
                            </span>
                        </li>
                    </ul>

                    <ProductDetailInfo product={product} />
                </aside>
            </div>

            <section className="product-reviews-section" aria-labelledby="reviews-heading">
                <ProductReviews reviews={productReviews} aggregateRating={product.rating} reviewCount={product.reviews} />
            </section>

            <RelatedProducts productId={product.id} />
        </article>
    );
}
