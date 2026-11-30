import Link from "next/link";
import { PlanComparison } from "@/components/PlanComparison";
import { RelatedGuides } from "@/components/RelatedGuides";
import { getGuide } from "@/lib/guides";
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const guide = getGuide("kakei-minaoshi")!;
const path = `/guide/${guide.slug}`;

export const metadata = pageMetadata({ title: guide.title, description: guide.description, path });
const breadcrumb = breadcrumbJsonLd([
  { name: "ホーム", path: "/" }, { name: "FIREガイド", path: "/guide" }, { name: guide.title, path },
]);
const article = articleJsonLd({
  headline: guide.heading, description: guide.description, path,
  datePublished: "2026-02-22", dateModified: guide.updated,
});

export default function KakeiMinaoshiPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <nav aria-label="パンくずリスト" className="text-xs text-zinc-500">
        <Link href="/" className="hover:text-zinc-900">ホーム</Link>
        <span aria-hidden> / </span>
        <Link href="/guide" className="hover:text-zinc-900">FIREガイド</Link>
        <span aria-hidden> / </span>{guide.title}
      </nav>
      <article className="mt-4 space-y-7 rounded-2xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700 sm:p-8">
        <header>
          <p className="text-xs text-zinc-500">{guide.category} ・ 約{guide.readingMinutes}分</p>
          <h1 className="mt-2 text-2xl font-bold text-zinc-900 sm:text-3xl">{guide.heading}</h1>
          <p className="mt-3">退職後、通信プランを見直して月5,000円浮いたら、年金が始まる前にいくら多く残るでしょうか。65歳で年金が始まる単身世帯を例に、残高の差と、それでも資金が足りなくなる年を別々に確かめます。</p>
        </header>

        <section id="fixed-cost-case" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl font-semibold text-zinc-900">60歳で退職した世帯の条件</h2>
          <p>これは当サイトが計算用に作った架空の世帯で、生活費や年金の全国平均ではありません。</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>60歳の年初資産は1,900万円。ここから90歳の年末まで試算。配偶者・子供、退職金・副収入はありません。</li>
            <li>「支出額で指定」で、家賃を除く生活費は月12.5万円、家賃は月7.5万円、その他の年払いは0円。年間支出は240万円です。</li>
            <li>65歳から家計に使える年金を年120万円と仮定。差額を手で追えるように、インフレ率・運用利回りはともに0%とします。</li>
          </ul>
          <PlanComparison example />
          <noscript><p>条件を切り替えるにはJavaScriptが必要です。表に表示している「月5,000円減らした場合」の計算は、このまま読めます。</p></noscript>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-zinc-900">月5,000円の差を、64歳と70歳で検算する</h2>
          <p><strong>年金前の5年間：</strong>見直し前の64歳末は1,900万円−240万円×5年＝700万円です。月5,000円減らすと年の支出は234万円になり、残高は730万円。ここまでの差は30万円です。</p>
          <p><strong>年金が始まってから：</strong>65歳以降の年間不足額は、元の条件で240万円−120万円＝120万円、見直した場合は114万円です。65〜70歳の6年分を引くと、70歳末は700万円−120万円×6＝<strong>−20万円</strong>に対し、730万円−114万円×6＝<strong>46万円</strong>です。</p>
          <p>見直した場合も71歳末には46万円−114万円＝−68万円です。資金が足りなくなるのは1年遅れますが、90歳まで賄えたわけではありません。年金前だけの不足を見たい場合は、<Link href="/guide/hitsuyou-shikin#pension-bridge" className="underline">働く年数と副収入を含めたつなぎ資金</Link>と比べてください。</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-zinc-900">自分の請求書を入力に移すとき</h2>
          <p>まず、契約前後の請求額を同じ期間で比べます。例えば端末の残債や手続きに一度だけ3万円かかるなら、月5,000円の差では6か月でようやく相殺です。上の表にはこの一時費用を含めていません。「その他・特別支出」は毎年繰り返す欄なので、一度だけの費用をそこに入れると翌年も引かれます。</p>
          <p>次に、請求書と入力欄を一対一にします。通信費なら生活費、家賃なら住居費だけを変え、両方からは引きません。割引が1年で終わる契約なら、以降もずっと安いこの例は使えません。年払い、解約後の代替サービス、残しておきたい保障も同じ期間で比べてください。</p>
          <p><Link href="/" className="font-medium underline">シミュレーターで自分の条件を試す</Link>場合は、まず現在の支出で計算し、結果の「条件を一つだけ変えて比べる」を使います。実際の差額が5,000円と異なる場合は、元の結果を控え、該当の入力欄だけを直して再計算してください。記事のモデル世帯が保存済みの条件を上書きすることはありません。</p>
        </section>
        <RelatedGuides currentSlug={guide.slug} />
      </article>
    </div>
  );
}
