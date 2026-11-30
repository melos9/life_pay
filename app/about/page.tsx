import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: "運営・編集方針",
  description: "このサイトの運営主体、試算用の仮定と公的資料の区別、計算・記事の主な改訂と訂正窓口を案内します。",
  path: "/about",
});

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-zinc-900">運営・編集方針</h1>
        <p className="mt-3">「{SITE_NAME}」は、早期退職を考える人が、日本の年金・住居費・進学の時期を自分の家計に重ねて確かめるための個人運営のサイトです。運営者がツールの開発とガイドの編集を行っています。</p>
      </header>
      <section>
        <h2 className="text-lg font-semibold text-zinc-900">公表値と、試算のために置いた数字を区別します</h2>
        <p className="mt-2">制度の金額には、対象年度・対象者と発行元の資料を示します。一方、大学の進路、塾の利用、将来の利回りは家計ごとに異なります。モデル世帯は計算を再現するための架空の例で、実在の利用者の成績でも、運営者が勧める退職時期でもありません。</p>
        <p className="mt-2">例えば国立大学の授業料は省令に標準額がありますが、実際に払う金額は大学によって違います。
          <Link className="underline" href="/guide/kyouiku-hi">教育費ガイド</Link>では、学校が公表する納付金と比較できるように、入学料を払う年と毎年の費用を分けています。</p>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-zinc-900">主な改訂</h2>
        <p className="mt-2"><time dateTime="2026-11-30">2026年11月30日</time></p>
        <ul className="mt-1 list-disc space-y-1.5 pl-5">
          <li>小中高の費用を文部科学省「令和5年度 子供の学習費調査」訂正版に合わせ、学年平均に含まれる入学時の費用を二重に加えないようにしました。</li>
          <li>年次試算では、退職後もローン完済年まで返済額を計上するようにしました。以前に保存した入力でも、再計算すると結果が変わる場合があります。</li>
          <li><Link href="/guide/hitsuyou-shikin#pension-bridge" className="underline">年金までのつなぎ資金</Link>を、退職後に働く場合と働かない場合で比較できるようにしました。</li>
          <li>退職前に積み立てを続ける年数がない人にも積立額を提案していた表示を廃止しました。結果画面と<Link href="/guide/kakei-minaoshi#fixed-cost-case" className="underline">固定費の計算例</Link>では、元の条件と一つ変えた条件を同じ計算式で比べられます。</li>
        </ul>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-zinc-900">数値や説明に疑問があるとき</h2>
        <p className="mt-2">記事には内容を改訂した日を表示します。制度の改正や統計の訂正があった場合は、元資料の対象年度を確認し、影響のある記事・入力例・計算設定を一緒に見直します。誤りを見つけたら、該当ページと箇所、照合した資料を
          <Link href="/contact" className="underline">訂正・お問い合わせ窓口</Link>へお知らせください。家計の実額や共有URLは不要です。</p>
        <p className="mt-2">広告の有無で初期値や計算結果は変わりません。個別の投資・税務相談は扱っていません。
          <Link href="/how-to-use#model" className="underline">計算の根拠と限界</Link>もご確認ください。</p>
      </section>
    </article>
  );
}
