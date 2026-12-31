import { NextResponse } from "next/server";
import { getBlogs } from "@/lib/blogs";
import { categories, products } from "@/lib/products";

export const dynamic = "force-dynamic";

const BASE_URL = "https://titaniumdioxidesupplier.co";

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const urlEntry = ({ loc, lastmod, changefreq = "weekly", priority = "0.7" }) => {
  const parts = [
    "  <url>",
    `    <loc>${escapeXml(loc)}</loc>`,
  ];

  if (lastmod) {
    parts.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`);
  }

  parts.push(
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  );

  return parts.join("\n");
};

export async function GET() {
  const entries = [
    urlEntry({ loc: `${BASE_URL}/`, changefreq: "daily", priority: "1.0" }),
    urlEntry({ loc: `${BASE_URL}/about`, changefreq: "monthly", priority: "0.8" }),
    urlEntry({ loc: `${BASE_URL}/products`, changefreq: "daily", priority: "0.9" }),
    urlEntry({ loc: `${BASE_URL}/blogs`, changefreq: "daily", priority: "0.8" }),
    urlEntry({ loc: `${BASE_URL}/contact`, changefreq: "monthly", priority: "0.8" }),
  ];

  for (const product of products) {
    if (product?.slug) {
      entries.push(
        urlEntry({
          loc: `${BASE_URL}/products/${encodeURIComponent(product.slug)}`,
          changefreq: "weekly",
          priority: "0.8",
        }),
      );
    }
  }

  for (const category of categories) {
    entries.push(
      urlEntry({
        loc: `${BASE_URL}/products/${encodeURIComponent(category.id)}`,
        changefreq: "weekly",
        priority: "0.8",
      }),
    );
  }

  try {
    const blogs = await getBlogs();
    for (const blog of blogs) {
      if (!blog?.permalink) continue;

      const date = blog.date ? new Date(blog.date) : null;
      const lastmod =
        date && !Number.isNaN(date.getTime()) ? date.toISOString() : undefined;

      entries.push(
        urlEntry({
          loc: `${BASE_URL}/blogs/${encodeURIComponent(blog.permalink)}`,
          lastmod,
          changefreq: "monthly",
          priority: "0.7",
        }),
      );
    }
  } catch (error) {
    console.error("Could not add blog URLs to sitemap:", error);
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
  ].join("\n");

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}