import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { articles } from "@/lib/articles";
import { createClient } from "@supabase/supabase-js";
import ArticleContent from "./ArticleContent";
import MinhLeArticle from "@/components/MinhLeArticle";
import { isArticleLanguage, minhLeArticles } from "@/lib/minh-le";

export const runtime = "edge";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://binhorizon.com";

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}


export async function generateMetadata(
  { params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const journal = minhLeArticles.find(a => a.slug === slug);
  if (journal) {
    const { lang } = await searchParams;
    const requested = lang ?? null;
    const language = isArticleLanguage(requested) ? requested : "vi";
    const title = journal.title[language];
    return {
      title: `${title} | Minh Le · BinHorizon`,
      description: journal.excerpt[language],
      openGraph: {
        title, description: journal.excerpt[language], url: `${BASE_URL}/tin-tuc/${slug}`,
        images: [{ url: `${BASE_URL}${journal.cover}`, width: 1536, height: 1024 }],
        type: "article", publishedTime: journal.date, authors: ["Minh Le"],
      },
    };
  }

  // Check static articles first
  const staticArticle = articles.find(a => a.slug === slug);
  if (staticArticle) {
    return {
      title: `${staticArticle.title} | BinHorizon`,
      description: staticArticle.excerpt,
      openGraph: {
        title: staticArticle.title,
        description: staticArticle.excerpt,
        url: `${BASE_URL}/tin-tuc/${slug}`,
        images: staticArticle.image ? [{ url: staticArticle.image, width: 1200, height: 630 }] : [],
        type: "article",
        publishedTime: staticArticle.date,
        authors: [staticArticle.author],
      },
    };
  }

  // Try DB
  try {
    const { data } = await getSupabase()
      .from("news_articles")
      .select("title, excerpt, image_url, published_at, author, source_url, source")
      .eq("slug", slug)
      .eq("status", "published")
      .single();

    if (data) {
      return {
        title: `${data.title} | BinHorizon Tin tức`,
        description: data.excerpt ?? undefined,
        openGraph: {
          title: data.title,
          description: data.excerpt ?? undefined,
          url: `${BASE_URL}/tin-tuc/${slug}`,
          images: data.image_url ? [{ url: data.image_url, width: 1200, height: 630 }] : [],
          type: "article",
          publishedTime: data.published_at,
          authors: data.author ? [data.author] : undefined,
        },
      };
    }
  } catch { /* fallthrough */ }

  return { title: "Tin tức | BinHorizon" };
}

export default async function ArticlePage(
  { params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> }
) {
  const { slug } = await params;
  const journal = minhLeArticles.find(a => a.slug === slug);
  if (journal) {
    const { lang } = await searchParams;
    const requested = lang ?? null;
    return <MinhLeArticle article={journal} initialLanguage={isArticleLanguage(requested) ? requested : undefined} />;
  }

  // Static articles
  const staticArticle = articles.find(a => a.slug === slug);
  if (staticArticle) {
    const related = articles
      .filter(a => a.id !== staticArticle.id && a.category === staticArticle.category)
      .slice(0, 3);
    return <ArticleContent article={staticArticle} related={related} />;
  }

  // Try DB
  try {
    const { data } = await getSupabase()
      .from("news_articles")
      .select("id, slug, title, excerpt, image_url, category, author, published_at, read_min, source, source_url, views")
      .eq("slug", slug)
      .eq("status", "published")
      .single();

    if (data) {
      // External scraped articles redirect to original source
      if (data.source !== "manual" && data.source_url) {
        redirect(data.source_url);
      }

      // Manual articles show full content (body stored separately)
      const article = {
        id: data.id,
        slug: data.slug ?? slug,
        title: data.title,
        titleEn: data.title,
        titleZh: data.title,
        excerpt: data.excerpt ?? "",
        excerptEn: data.excerpt ?? "",
        excerptZh: data.excerpt ?? "",
        body: data.excerpt ?? "",
        bodyEn: data.excerpt ?? "",
        bodyZh: data.excerpt ?? "",
        category: data.category,
        categoryEn: data.category,
        categoryZh: data.category,
        author: data.author ?? data.source,
        date: data.published_at,
        readMin: data.read_min,
        image: data.image_url ?? "",
        featured: false,
      };

      return <ArticleContent article={article} related={[]} />;
    }
  } catch { /* fallthrough */ }

  notFound();
}
