import { notFound } from "next/navigation";
import ProductDetail from "@/components/product/ProductDetail";
import ProductsPage from "../page";
import {
  categories,
  products,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/products";
import PageHero from "@/components/ui/PageHero";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }) {
  const category = categories.find((c) => c.id === params.slug);
  if (category) return { title: category.label, description: category.blurb };

  const product = getProductBySlug(params.slug);

  return {
    title: product.name,
    description: product.summary,
    openGraph: {
      title: product.name,
      description: product.summary,
      ...(product.ogImage ? { images: [product.ogImage] } : {}),
    },
  };
}

export default function ProductPage({ params }) {
  // if the URL is a category, show the products list
  if (categories.some((c) => c.id === params.slug)) return <ProductsPage />;

  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <>
     <PageHero
            eyebrow="Chemicals & Materials"
            title={product.name}
            highlight=""
            description="Titanium dioxide, road-marking materials, resins, stearates and more – ISO-certified supply for paint, plastics, adhesives, rubber and infrastructure."
            bannerImage="/images/hero_1.webp"
          />
    <ProductDetail product={product} related={getRelatedProducts(product, 4)} />

    </>

  );
}
