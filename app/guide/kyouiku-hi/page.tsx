import Link from "next/link";
import { pageMetadata, breadcrumbJsonLd, articleJsonLd } from "@/lib/seo";
import { getGuide } from "@/lib/guides";
import { RelatedGuides } from "@/components/RelatedGuides";
import {
  ENTRANCE_FEE, NATIONAL_TUITION_SOURCE, SCHOOL_ANNUAL_AVERAGE, SCHOOL_COST_SOURCE,
  STUDENT_COST_SOURCE, UNIV_PER_YEAR, type UniversityType,
} from "@/lib/education";

const guide = getGuide("kyouiku-hi")!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guide/${guide.slug}`,
});

const BREADCRUMB_JSON_LD = breadcrumbJsonLd([
  { name: "ホーム", path: "/" },
  { name: "FIREガイド", path: "/guide" },
  { name: guide.title, path: `/guide/${guide.slug}` },
]);

const ARTICLE_JSON_LD = articleJsonLd({
  headline: guide.heading,
  description: guide.description,
  path: `/guide/${guide.slug}`,
  datePublished: "2026-02-26",
  dateModified: guide.updated,
});

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const universityPaths: Exclude<UniversityType, "進学しない">[] = ["国公立", "私立文系", "私立理系"];
const firstYear = (path: UniversityType) => UNIV_PER_YEAR[path] + ENTRANCE_FEE.大学[path];

export default function KyouikuHiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSON_LD) }}
      />

      <div className="mx-auto max-w-3xl">
        <nav aria-label="パンくずリスト" className="text-xs text-zinc-500">
          <Link href="/" className="hover:text-zinc-900">
            ホーム
          </Link>
          <span className="mx-1.5" aria-hidden>
            /
          </span>
          <Link href="/guide" className="hover:text-zinc-900">
            FIREガイド
          </Link>
          <span className="mx-1.5" aria-hidden>
            /
          </span>
          <span className="text-zinc-700">{guide.title}</span>
        </nav>

        <article className="mt-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 lg:p-8">
          <header>
            <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
              {guide.category} ・ 約{guide.readingMinutes}分
            </span>
            <h1 className="mt-2 text-2xl font-bold leading-snug tracking-tight text-zinc-900 sm:text-3xl">
              {guide.heading}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-700">
              FIREや老後の計画を立てるうえで、教育費は避けて通れない大きな出費です。
              進路が公立か私立か、文系か理系かで総額は大きく変わります。
              この記事では、文部科学省やJASSO（日本学生支援機構）の調査をもとにした段階別の目安と、
              無理なく備えるための考え方を整理します。
            </p>
          </header>

          <section className="mt-8">
            <h2 className="text-xl font-semibold text-zinc-900">段階別の教育費（年額の目安）</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              下表は学校教育費（入学時の費用も含む）と給食費の合計です。学校外の塾や習い事を含む「学習費総額」とは違います。
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 text-left text-zinc-500">
                    <th className="py-2 pr-3 font-medium">段階</th>
                    <th className="py-2 pr-3 font-medium">公立</th>
                    <th className="py-2 font-medium">私立</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(SCHOOL_ANNUAL_AVERAGE).map(([stage, costs]) => (
                    <tr key={stage} className="border-b border-zinc-100">
                      <th scope="row" className="py-2.5 pr-3 text-left font-medium text-zinc-900">{stage}</th>
                      <td className="py-2.5 pr-3 text-zinc-700">{yen(costs.公立)}</td>
                      <td className="py-2.5 text-zinc-700">{yen(costs.私立)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              出典：<a href={SCHOOL_COST_SOURCE} className="underline underline-offset-2">文部科学省「令和5年度 子供の学習費調査」訂正版、調査結果の概要・表1</a>。
              小中学校は学校教育費＋学校給食費、高校は全日制の学校教育費です。
              試算では、平均年額 × 在学年数のうち、入学金として仮定した分だけを入学年に寄せています。表の平均に入学金をもう一度足す計算ではありません。
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-semibold text-zinc-900">大学でかかる費用（4年間の目安）</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              教育費のもっとも大きな山は大学です。入学料と授業料を合わせた4年間の目安は次のとおりです
              （自宅通学を想定。下宿する場合は家賃・生活費が別途かかります）。
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[360px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 text-left text-zinc-500">
                    <th className="py-2 pr-3 font-medium">進路</th>
                    <th className="py-2 font-medium">4年間の目安</th>
                  </tr>
                </thead>
                <tbody>
                  {universityPaths.map((path) => (
                    <tr key={path} className="border-b border-zinc-100">
                      <th scope="row" className="py-2.5 pr-3 text-left font-medium text-zinc-900">{path}</th>
                      <td className="py-2.5 font-semibold text-zinc-900">{yen(UNIV_PER_YEAR[path] * 4 + ENTRANCE_FEE.大学[path])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              表は本ツールの年額 × 4 ＋ 入学料1回の試算です。「国公立」には
              <a href={NATIONAL_TUITION_SOURCE} className="underline underline-offset-2">国立大学の省令の標準額</a>
              を使用し、公立大学ごとの料金差は反映しません。私立の設定額は比較のための仮定で、志望校の納付額ではありません。
              学費と生活費の区分は<a href={STUDENT_COST_SOURCE} className="underline underline-offset-2">日本学生支援機構「学生生活調査」</a>で、実際の入学料は各校の募集要項で確認してください。
            </p>
          </section>

          <section id="overlap" className="mt-8 scroll-mt-24">
            <h2 className="text-xl font-semibold text-zinc-900">試算例：きょうだいの大学4年と入学が重なる年</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              親が50歳の年に上の子が21歳で国公立の4年生、下の子が18歳で私立理系に入学するとします。
              この年の学費だけで、上の子の年額{yen(UNIV_PER_YEAR.国公立)} ＋ 下の子の年額{yen(UNIV_PER_YEAR.私立理系)} ＋ 入学料{yen(ENTRANCE_FEE.大学.私立理系)}
              ＝ <strong>{yen(UNIV_PER_YEAR.国公立 + firstYear("私立理系"))}</strong>です。
              下の子も国公立なら同じ年は{yen(UNIV_PER_YEAR.国公立 + firstYear("国公立"))}。家計にとっては4年分の総額だけでなく、この年に払えるかが違いになります。
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              手元で確かめるには、シミュレーターで現在年齢を50歳にし、2人の「子供の現在年齢」と進路を上記のとおり入力します。
              「年次明細」の50歳の<strong>教育費</strong>を見て、下の子の大学だけを変えて再計算してください。
              この例に下宿費・受験旅費・生活費は含みません。子供の生活費は別の列です。
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-semibold text-zinc-900">塾・習い事の費用も忘れずに</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              学校の費用に加えて、多くの家庭で発生するのが<strong>塾・習い事</strong>です。
              このツールでは、通う場合の例として小学校高学年は年40万円、中学校は年45万円、高校は年55万円を計上します。
              通わない子も含む全国平均ではありません。習い事は月謝を変更できます。季節講習や用具代が別なら、年間の実額を確認しましょう。
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              これらは選ぶかどうかを家庭で決められる費用です。すべてを詰め込むと負担が大きくなるため、
              優先順位をつけて計画に織り込みましょう。
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-semibold text-zinc-900">教育費を無理なく備える3つの方法</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700">
              <li>
                <strong>児童手当を使わずに貯める：</strong>
                受け取った児童手当を生活費に使わず、そのまま積み立てるだけでもまとまった額になります。
              </li>
              <li>
                <strong>早く・自動で積み立てる：</strong>
                子どもが小さいうちから毎月一定額を自動でよけておくと、大学入学時の大きな支出に備えられます。
                長い時間をかけられるほど、運用の効果も期待できます。
              </li>
              <li>
                <strong>制度の使い分け：</strong>
                元本の安全性を重視するなら学資保険や預金、値動きを許容できるならNISAでの積立など、
                リスク許容度に応じて手段を選びます。使う時期が決まっているお金なので、取り崩す数年前からは
                安全資産の比率を高めるのが定石です。
              </li>
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-semibold text-zinc-900">FIRE計画に組み込むときの注意</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              教育費は<strong>発生する時期が集中する</strong>のが特徴です。とくに大学入学の年は、入学料・前期授業料・
              引っ越し費用などが重なり、家計への負担がピークになります。FIRE後にこの山が来ると、
              資産の取り崩しペースが一気に速まることもあります。
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              そのため、教育費は生活費とは<strong>別枠</strong>で見積もり、いつ・いくら必要になるかを
              時系列で把握しておくことが重要です。本サイトの{" "}
              <Link href="/" className="underline underline-offset-2 hover:text-zinc-900">
                シミュレーター
              </Link>{" "}
              は、子どもの人数・進学プラン（公立／私立、大学・大学院）・塾・習い事を入力すると、
              教育費を含めた年次の資産推移を自動で計算します。
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-semibold text-zinc-900">まとめ</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-700">
              <li>教育費は公立か私立か、文理でかかる額が大きく変わる。</li>
              <li>最大の山は大学。4年間で国公立約240万円〜私立理系約550万円が目安。</li>
              <li>塾・習い事は選択できる費用。優先順位をつけて計画に反映する。</li>
              <li>発生時期が集中するため、生活費とは別枠で時系列に備える。</li>
            </ul>
          </section>

          <RelatedGuides currentSlug={guide.slug} />

          <p className="mt-8 text-xs leading-relaxed text-zinc-400">
            ※ 金額はいずれも文部科学省「子供の学習費調査」、JASSO「学生生活調査」、文部科学省令の標準額などを
            参考にした目安であり、年度・地域・学校により異なります。最新の数値は各機関の公式資料をご確認ください。
            本記事は投資助言ではありません。
          </p>
        </article>
      </div>
    </>
  );
}
