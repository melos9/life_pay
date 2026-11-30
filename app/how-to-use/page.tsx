import Link from "next/link";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "使い方・計算の根拠",
  description:
    "手取りと支出の入力から年末資産の検算までを解説。FIREの前倒し判定と25倍の目安、賃貸・ローン・年金・税金をどう扱うかを確認できます。",
  path: "/how-to-use",
});

const BREADCRUMB_JSON_LD = breadcrumbJsonLd([
  { name: "ホーム", path: "/" },
  { name: "使い方", path: "/how-to-use" },
]);

export default function HowToUsePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }}
      />
      <section className="mx-auto max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 lg:p-8">
      <h1 className="text-xl sm:text-2xl font-bold text-zinc-900">使い方・計算の根拠</h1>
      <p className="mt-3 text-sm leading-relaxed text-zinc-700">
        このシミュレーターは、現在の資産・収入・支出・年金・家族構成をもとに、将来の資産推移を年次で試算するツールです。
      </p>

      <h2 className="mt-6 text-lg font-semibold text-zinc-900">基本的な手順</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-700">
        <li>「基本情報」の年収は額面ではなく年間の手取りです。総資産に、住み続ける自宅など生活費として取り崩せないものを含めないでください。</li>
        <li>生活費・住居費は月額、その他の特別支出は年額です。子供の食費などを子供別に入力するなら、世帯の生活費からその分を除きます。</li>
        <li>必要に応じて「子供の費用」「配偶者」「リタイア後の収入（サイド収入）」を入力します。</li>
        <li>「計算する」を押し、退職した年・年金が始まる年・教育費が重なる年を「年次明細」で見比べます。入力を変えたら「再計算する」を押してください。</li>
        <li>結果の「条件を一つだけ変えて比べる」では、元の入力を保存したまま、退職後の生活費・本人の退職年齢・退職後の利回りの違いを試せます。自分の計画で適用できる項目だけ表示します。<Link className="underline" href="/guide/kakei-minaoshi#fixed-cost-case">月5,000円の見直し例</Link>なら、何も入力せずに試せます。</li>
      </ol>

      <h2 id="model" className="mt-6 scroll-mt-24 text-lg font-semibold text-zinc-900">年末資産を1年分、手で確かめる</h2>
      <p className="mt-3 text-sm leading-relaxed text-zinc-700">
        「支出額で指定」では年間収支＝収入＋年金−支出。年末資産は「年初資産＋年間収支＋運用損益」です。
        収入・支出は年の途中に発生するとみなし、年初資産に年間収支の半分を足した額（最低0円）にその年の利回りを掛けます。
      </p>
      <p className="mt-3 rounded-xl bg-zinc-50 p-4 text-sm leading-relaxed">
        初期設定の30歳なら、年初資産100万円、手取り年400万円。年の支出は（生活費9万円＋家賃7.5万円）×12＋特別支出24万円＝222万円です。
        残る178万円を年初から全額運用するわけではありません。運用益は（100万円＋178万円÷2）×4%＝7.56万円で、
        <strong>年末資産は285.56万円</strong>です。画面では項目ごとに丸めて表示します。
      </p>

      <h2 className="mt-6 text-lg font-semibold text-zinc-900">同じグラフで混同しやすい3つの数字</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700">
        <li><strong>リタイア時の予測資産：</strong>希望年齢の年初残高です。退職金がある場合、その年に1回計上されるので、受取後の額は年末の明細に現れます。</li>
        <li><strong>25倍の目安：</strong>退職後の支出に切り替わる年の生活費・住居費・その他支出の25倍です。子供費は含まず、年金や副収入を差し引きません。</li>
        <li><strong>希望年齢より前のFIRE：</strong>現在から希望年齢の前年まで、本人だけがその年に本業を辞めた場合を試し、想定寿命まで毎年の年末残高が正になる最初の年齢を表示します。前倒し判定では退職金は見込みません。「候補なし」でも希望年齢での計画が破綻するという意味ではありません。</li>
      </ul>

      <h2 className="mt-6 text-lg font-semibold text-zinc-900">どこまで計算に入るか</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700">
        <li><strong>住まいと物価：</strong>賃貸の家賃は退職前後に指定した額でそれぞれ固定。持ち家は完済年齢までローン、その翌年から維持費を計上します。生活費、持ち家の住居費、教育費などには設定したインフレ率を掛けます。実際の返済予定表や家賃改定を予測するものではありません。</li>
        <li><strong>年金：</strong>本人は退職後、入力した受給開始年齢以降に年額を一定で計上します。在職中の本人の年金、繰下げ増額や将来の改定は自動計算しません。初期値は<a href="https://www.nenkin.go.jp/oshirase/taisetu/kojin/2026/202604/0401.html" className="underline">日本年金機構の令和8年度の満額例</a>（昭和31年4月2日以後生まれ、月70,608円）を12倍した仮定です。加入記録に基づく見込額に置き換えてください。</li>
        <li><strong>取り崩し率：</strong>定率モードでは年初資産の指定割合が生活費等の予算で、年金・副収入で賄えない部分を資産から出します。子供費は別枠です。残高が減れば使える額も減るので、「資産が残る」と「生活水準を維持できる」は別です。</li>
        <li><strong>税・社会保険：</strong>給与や年金の税、保険料、運用手数料は個別計算しません。家計から出る分を支出に入れ、手取りに既に反映した分は足さないでください。退職金だけは<a className="underline" href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1420.htm">国税庁の一般的な退職所得の計算</a>を用いた概算です。短期勤続・役員・複数の退職金などの例外には対応しません。</li>
        <li><strong>運用リスク：</strong>リタイア前後それぞれ一定の利回りとする試算で、暴落や成功確率はモデル化しません。「支出額で指定」のまま退職後利回りだけを下げて再計算すると、その仮定にどれだけ依存しているか比較できます。</li>
      </ul>

      <h2 className="mt-6 text-lg font-semibold text-zinc-900">データの取り扱い</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700">
        <li>通常の入力はブラウザ内に保存されます。「URLで保存」を使うと、金額や家族の表示名を含む入力条件がURLにも入ります。共有先には内容が伝わるので、実名は入力しないでください。</li>
        <li>詳しくは<Link href="/privacy-policy" className="ml-1 underline underline-offset-2 text-zinc-900">プライバシーポリシー</Link>をご確認ください。</li>
      </ul>

      <h2 className="mt-6 text-lg font-semibold text-zinc-900">免責事項（必ずご確認ください）</h2>
      <p className="mt-3 text-sm leading-relaxed text-zinc-700">
        試算結果の取り扱い、将来非保証、責任範囲などの重要事項は、
        <Link href="/disclaimer" className="underline underline-offset-2 text-zinc-900">
          免責事項ページ
        </Link>
        にまとめています。ご利用前にご確認ください。
      </p>

      <Link href="/" className="mt-5 inline-block text-sm font-medium underline">シミュレーターで確かめる</Link>
    </section>
    </>
  );
}
