import { notFound } from "next/navigation";
import ProductDetail from "@/components/product/ProductDetail";
import {
  categories,
  categoryById,
  products,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/products";
import PageHero from "@/components/ui/PageHero";
import ProductCatalogue from "@/components/product/ProductCatalogue";
import { Suspense } from "react";
import CTA from "@/components/CTA";

export function generateStaticParams() {
  return [
    ...products.map((product) => ({ slug: product.slug })),
    ...categories.map((category) => ({ slug: category.id })),
  ];
}

export function generateMetadata({ params }) {
  const category = categoryById[params.slug];
  if (category) {
    return {
      title: `${category.label} Products`,
      description: category.blurb,
      alternates: {
        canonical: `/products/${encodeURIComponent(category.id)}`,
      },
    };
  }

  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.summary,
    alternates: {
      canonical: `/products/${encodeURIComponent(product.slug)}`,
    },
    openGraph: {
      title: product.name,
      description: product.summary,
      ...(product.ogImage ? { images: [product.ogImage] } : {}),
    },
  };
}

export default function ProductPage({ params }) {
  const category = categoryById[params.slug];
  if (category) {
    return (
      <div className="bg-[#f8faff] text-[#101d3d]">
        <PageHero
          eyebrow="Chemicals & Materials"
          title={category.label}
          highlight="Products"
          description={category.tagline}
          bannerImage="/images/hero_1.webp"
        />
        <Suspense fallback={<div className="min-h-[50vh]" />}>
          <ProductCatalogue initialCategory={category.id} />
        </Suspense>
        <CTA />
      </div>
    );
  }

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
