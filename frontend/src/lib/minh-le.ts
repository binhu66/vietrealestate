import data from "./minh-le-articles.json";

export type ArticleLanguage = "vi" | "en" | "zh" | "ru" | "ko";
export type Localized = Record<ArticleLanguage, string>;
export type FigureNode = {
  tag: "figure" | "figcaption" | "strong" | "span" | "div" | "i" | "b" | "small";
  className?: string;
  style?: React.CSSProperties;
  children: (FigureNode | string)[];
};
export type ArticleBlock =
  | { kind: "p" | "h2"; text: Localized }
  | { kind: "img"; src: string }
  | { kind: "figure"; figures: Record<ArticleLanguage, FigureNode[]> }
  | { kind: "calc" };
export interface MinhLeArticle {
  slug: string;
  originalSlug: string;
  date: string;
  title: Localized;
  excerpt: Localized;
  cover: string;
  alt: string;
  blocks: ArticleBlock[];
  refs: [string, string][];
  source?: string;
  previous?: string;
  originalUrl: string;
}

export const minhLeArticles = data as unknown as MinhLeArticle[];
export const articleLanguages: { code: ArticleLanguage; name: string }[] = [
  { code: "vi", name: "Tiếng Việt" }, { code: "en", name: "English" },
  { code: "zh", name: "中文" }, { code: "ru", name: "Русский" },
  { code: "ko", name: "한국어" },
];
export function isArticleLanguage(value: string | null): value is ArticleLanguage {
  return articleLanguages.some(language => language.code === value);
}
