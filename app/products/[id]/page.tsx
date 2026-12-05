import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProduct } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main style={{ maxWidth: "700px", margin: "0 auto", padding: "2rem" }}>
      <Link href="/">← Back to Catalog</Link>
      <div style={{ marginTop: "1.5rem" }}>
        <span style={{ color: "#64748b", textTransform: "uppercase", fontSize: "0.85rem" }}>
          {product.category}
        </span>
        <h1 style={{ margin: "0.5rem 0" }}>{product.name}</h1>
        <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>${product.price}</p>
        <p style={{ margin: "1rem 0", lineHeight: 1.6 }}>{product.description}</p>
        <p>{product.inStock ? "✅ In Stock" : "❌ Out of Stock"}</p>
      </div>
    </main>
  );
}