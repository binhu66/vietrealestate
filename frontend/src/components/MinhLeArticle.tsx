"use client";

import { createElement, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale";
import { articleLanguages, type ArticleLanguage, type FigureNode, type MinhLeArticle as Article } from "@/lib/minh-le";
import styles from "./minh-le.module.css";

const labels = {
  vi: ["Tin tức", "Ngôn ngữ bài viết", "Nguồn", "Minh họa bằng AI", "Bài trước", "Bài gốc"],
  en: ["News", "Article language", "Sources", "AI illustration", "Previous article", "Original article"],
  zh: ["新闻", "文章语言", "资料来源", "AI 插画", "上一篇", "原文"],
  ru: ["Новости", "Язык статьи", "Источники", "Иллюстрация ИИ", "Предыдущая статья", "Оригинал"],
  ko: ["뉴스", "글 언어", "출처", "AI 삽화", "이전 글", "원문"],
};

function figureNode(node: FigureNode | string, key: number): React.ReactNode {
  if (typeof node === "string") return node;
  const { tag, className, style, children } = node;
  return createElement(tag, { key, className, style }, children.map(figureNode));
}

function emphasis(text: string) {
  return text.split(/(\*\*.*?\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part);
}

const calculatorLabels = {
  vi: ["Tiền thuê căn A thấp hơn mỗi tháng", "Phí chung trả thêm ở A mỗi tháng", "Tiền đi lại thêm mỗi ngày của bạn ở A", "Số ngày đi lại trong tháng", "Số người chia đều tiền thuê và phí chung", "Tiết kiệm mỗi tháng", "Hai căn bằng nhau"],
  en: ["Monthly rent saved at A", "Extra monthly shared fees at A", "Your extra daily round-trip cost at A", "Travel days per month", "People sharing rent and fees equally", "Monthly savings", "Same monthly cost"],
  zh: ["A 每月少付的整套房租", "A 每月多付的全屋公共费用", "住 A 每天往返多花的路费", "每月出行天数", "平摊房租和公共费用人数", "每人每月节省", "两套每月成本相同"],
  ru: ["Экономия на аренде в А за месяц", "Доплаты за квартиру А в месяц", "Ваша доплата за дорогу в день в А", "Дней поездок в месяц", "Сколько человек делят аренду и сборы поровну", "Экономия за месяц", "Расходы одинаковы"],
  ko: ["A의 월세 절감액", "A의 월 추가 공용 비용", "A의 1인당 하루 추가 왕복 교통비", "월 이동 일수", "월세와 공용 비용을 나누는 인원", "월 절약액", "월 비용이 같습니다"],
};

function RentCalculator({ language }: { language: ArticleLanguage }) {
  const [values, setValues] = useState([500000, 0, 30000, 22, 1]);
  const words = calculatorLabels[language];
  const [rent, fee, fare, days, people] = values;
  const valid = values.every(v => Number.isFinite(v) && v >= 0) && people >= 1 && days <= 31 && people <= 100;
  const difference = valid ? Math.round((rent - fee) / people - fare * days) : 0;
  return <div className={styles.calculator}>
    {values.map((value, i) => <label key={i}>
      <span>{words[i]}{i < 3 ? " (VND)" : ""}</span>
      <input type="number" min={i === 4 ? 1 : 0} max={[999999999, 999999999, 999999999, 31, 100][i]}
        value={Number.isNaN(value) ? "" : value} onChange={event => setValues(old => old.map((v, n) => n === i ? event.target.valueAsNumber : v))} />
    </label>)}
    <output aria-live="polite">{!valid ? "—" : difference === 0 ? words[6] : `${difference > 0 ? "A" : "B"} · ${words[5]} ${Math.abs(difference).toLocaleString(language)} VND`}</output>
  </div>;
}

export default function MinhLeArticle({ article, initialLanguage }: { article: Article; initialLanguage?: ArticleLanguage }) {
  const { locale } = useLocale();
  const [language, setLanguage] = useState<ArticleLanguage>(initialLanguage ?? locale);
  const previousLocale = useRef(locale);
  useEffect(() => {
    if (previousLocale.current !== locale) {
      previousLocale.current = locale;
      if (!initialLanguage) setLanguage(locale);
    }
  }, [locale, initialLanguage]);
  function changeLanguage(next: ArticleLanguage) {
    setLanguage(next);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(null, "", url);
  }
  const words = labels[language];
  return <article className={styles.article} lang={language}>
    <div className={styles.toolbar}>
      <Link href="/tin-tuc">← {words[0]}</Link>
      <label>{words[1]} <select value={language} onChange={e => changeLanguage(e.target.value as ArticleLanguage)}>
        {articleLanguages.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
      </select></label>
    </div>
    <p className={styles.kicker}>MINH LE · BINHORIZON JOURNAL</p>
    <h1>{article.title[language]}</h1>
    <p className={styles.byline}>Minh Le · {article.date}</p>
    <img className={styles.cover} src={article.cover} alt={article.title[language]} />
    <p className={styles.credit}>{words[3]}</p>
    <div className={styles.body}>
      {article.blocks.map((block, i) => {
        if (block.kind === "p") return <p key={i}>{emphasis(block.text[language])}</p>;
        if (block.kind === "h2") return <h2 key={i}>{emphasis(block.text[language])}</h2>;
        if (block.kind === "img") return <figure key={i}><img src={block.src} alt={words[3]} loading="lazy" /><figcaption>{words[3]}</figcaption></figure>;
        if (block.kind === "figure") return <div key={i} className={styles.figure}>{block.figures[language].map(figureNode)}</div>;
        return <RentCalculator key={i} language={language} />;
      })}
      {article.refs.length > 0 && <section className={styles.sources}><h2>{words[2]}</h2><ol>
        {article.refs.map(([name, url], i) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">[{i + 1}] {name}</a></li>)}
      </ol></section>}
      {article.source && <p><a href={article.source} target="_blank" rel="noopener noreferrer">ViProperty</a></p>}
      <p><a href={article.originalUrl} target="_blank" rel="noopener noreferrer">{words[5]} · Minh Le</a></p>
      {article.previous && <p><Link href={`/tin-tuc/minh-le-${article.previous}?lang=${language}`}>← {words[4]}</Link></p>}
    </div>
  </article>;
}
