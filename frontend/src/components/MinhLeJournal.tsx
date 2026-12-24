"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale";
import entries from "@/lib/minh-le-index.json";

const labels = {
  vi: ["Góc nhà ở cùng Minh Le", "Xem tất cả", "Thu gọn", "Đọc bài"],
  en: ["Housing notes by Minh Le", "View all", "Show less", "Read article"],
  zh: ["Minh Le 房产专栏", "查看全部", "收起", "阅读文章"],
  ko: ["Minh Le 부동산 칼럼", "전체 보기", "접기", "글 읽기"],
};

export default function MinhLeJournal({ home = false }: { home?: boolean }) {
  const { locale } = useLocale();
  const [expanded, setExpanded] = useState(false);
  const words = labels[locale];
  const visible = entries.slice(0, home ? 1 : expanded ? entries.length : 3);
  return <section className={home ? "max-w-7xl mx-auto px-4 pb-10" : "mb-10"}>
    <div className="flex items-center justify-between gap-4 mb-4">
      <h2 className="text-xl font-black text-gray-900">{words[0]}</h2>
      {home ? <Link className="text-red-700 font-semibold text-sm" href="/tin-tuc#minh-le">{words[1]} →</Link> :
        <button className="text-red-700 font-semibold text-sm" onClick={() => setExpanded(!expanded)}>{expanded ? words[2] : words[1]} →</button>}
    </div>
    <div id="minh-le" className={home ? "grid grid-cols-1" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"}>
      {visible.map(entry => <Link key={entry.slug} href={`/tin-tuc/${entry.slug}`}
        className="group overflow-hidden rounded-2xl border border-gray-200 bg-white hover:shadow-md transition-shadow">
        <div className={home ? "grid sm:grid-cols-[240px_1fr]" : ""}>
          <div className="aspect-video overflow-hidden bg-gray-100"><img src={entry.cover} alt={entry.title[locale]} className="w-full h-full object-cover" loading="lazy" /></div>
          <div className="p-4">
            <p className="text-xs text-gray-500 mb-2">Minh Le · {entry.date}</p>
            <h3 className="font-bold text-gray-900 group-hover:text-red-700 mb-2">{entry.title[locale]}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{entry.excerpt[locale]}</p>
          </div>
        </div>
      </Link>)}
    </div>
  </section>;
}
