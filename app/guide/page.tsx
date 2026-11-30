import Link from "next/link";
import type { Metadata } from "next";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { breadcrumbJsonLd } from "@/lib/seo";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "FIREガイド｜早期リタイア・資産形成の基礎知識",
  description:
    "FIRE（経済的自立と早期リタイア）を目指す人向けの解説記事一覧。FIREの意味と種類、4%ルール、必要資金の計算、教育費、達成までのロードマップまで、はじめての人にもわかりやすくまとめています。",
  alternates: { canonical: absoluteUrl("/guide") },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: absoluteUrl("/guide"),
    siteName: SITE_NAME,
    title: `FIREガイド｜早期リタイア・資産形成の基礎知識｜${SITE_NAME}`,
    description:
      "FIREの意味と種類、4%ルール、必要資金の計算、教育費、達成までのロードマップをまとめたガイド記事一覧。",
  },
};

const BREADCRUMB_JSON_LD = breadcrumbJsonLd([
  { name: "ホーム", path: "/" },
  { name: "FIREガイド", path: "/guide" },
]);

const ITEM_LIST_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: GUIDES.map((g, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: absoluteUrl(`/guide/${g.slug}`),
    name: g.heading,
  })),
};

export default function GuideIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ITEM_LIST_JSON_LD) }}
      />

      <div className="mx-auto max-w-3xl">
        <nav aria-label="パンくずリスト" className="text-xs text-zinc-500">
          <Link href="/" className="hover:text-zinc-900">
            ホーム
          </Link>
          <span className="mx-1.5" aria-hidden>
            /
          </span>
          <span className="text-zinc-700">FIREガイド</span>
        </nav>

        <header className="mt-4">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            FIREガイド
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">
            退職後の家計で確かめたいことから選んでください。年金の受給開始や進学の時期など、手元の数字で計算例を確かめたら、
            <Link href="/" className="mx-0.5 underline underline-offset-2 hover:text-zinc-900">
              資産シミュレーター
            </Link>
            で自分の数字を当てはめてみてください。
          </p>
        </header>

        <nav aria-label="目的別のガイド" className="mt-6 rounded-xl border border-zinc-200 bg-white p-4 text-sm">
          <h2 className="font-semibold">いま確認したいこと</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li><Link href="/guide/hitsuyou-shikin#pension-bridge" className="underline underline-offset-2">年金が始まる前の5年間、いくら取り崩すか</Link> ── 副収入あり・なしを比較</li>
            <li><Link href="/guide/kakei-minaoshi#fixed-cost-case" className="underline underline-offset-2">月5,000円の固定費を減らすと、退職後の残高は何年持つか</Link> ── 見直し前後を同じ年齢で比較</li>
            <li><Link href="/guide/kyouiku-hi#overlap" className="underline underline-offset-2">大学の入学料ときょうだいの学費が同じ年に来るとき</Link> ── 年次明細で検算</li>
            <li><Link href="/guide/4percent-rule" className="underline underline-offset-2">年間支出の25倍をどう読むか</Link> ── 米国の研究と本ツールの違い</li>
          </ul>
        </nav>

        <section className="mt-8 space-y-4">
          <h2 className="text-lg font-semibold">すべてのガイド</h2>
          {GUIDES.map((g, index) => (
            <Link
              key={g.slug}
              href={`/guide/${g.slug}`}
              className="block rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 hover:bg-zinc-50 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-[11px] font-semibold text-white">
                  {index + 1}
                </span>
                <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
                  {g.category}
                </span>
                <span className="text-[11px] text-zinc-400">
                  約{g.readingMinutes}分で読めます
                </span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-zinc-900 sm:text-lg">
                {g.heading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {g.description}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-zinc-900">
                続きを読む
                <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </section>

        <p className="mt-8 text-xs leading-relaxed text-zinc-400">
          ※ 本ガイドは資産形成・ライフプランを考えるための一般的な情報提供を目的としており、特定の金融商品の勧誘や投資助言ではありません。
          制度や税制の最新の内容は、必ず公的機関の公式情報をご確認ください。
        </p>
      </div>
    </>
  );
}
