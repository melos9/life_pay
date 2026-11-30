"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { retiredBudgetStartAge, simulate, type FireSettings, type SimulationResult } from "@/lib/forecast";
import { comparisonOptions, FIXED_COST_CASE } from "@/lib/plan-comparison";

const man = (yen: number) => (yen / 10_000).toLocaleString("ja-JP", { maximumFractionDigits: 2 });
const depletion = (age: number | null) => age === null ? "想定寿命までなし" : `${age}歳`;

type Props = { settings: FireSettings; base: SimulationResult } | { example: true };

export function PlanComparison(props: Props) {
  const example = "example" in props;
  const settings = example ? FIXED_COST_CASE : props.settings;
  const applied = example ? undefined : props.base;
  const base = useMemo(() => applied ?? simulate(settings), [applied, settings]);
  const [selected, setSelected] = useState("living");
  const options = useMemo(() => comparisonOptions(settings), [settings]);
  const option = options.find((item) => item.id === selected) ?? options[0];
  const comparison = useMemo(() => option && simulate(option.settings), [option]);
  const ages = new Set([settings.retireAge, option?.settings.retireAge, settings.pensionStartAge - 1,
    settings.pensionStartAge, retiredBudgetStartAge(settings), base.depletionAge, comparison?.depletionAge, settings.lifeAge]);

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm sm:p-6">
      <h2 className="text-lg font-semibold">条件を一つだけ変えて比べる</h2>
      <p className="mt-2 text-zinc-700">{example ? "この表の基準は記事のモデル世帯です。比較しても、ご自身の保存済みの家計には影響しません。" : "基準は直近の試算です。条件を選んでも、入力欄・保存内容・下のグラフは変わりません。"}</p>
      {option && comparison ? (
        <>
          <label className="mt-4 block font-medium">比較する条件
            <select className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white p-2 sm:w-auto"
              value={option.id} onChange={(e) => setSelected(e.target.value)}>
              {options.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <div aria-live="polite" aria-atomic="true" className="mt-3">
            <p className="text-zinc-700">
              {option.id === "living" && `${retiredBudgetStartAge(settings)}歳から使う生活費を月${man(settings.monthlyLivingRetired)}万円から${man(option.settings.monthlyLivingRetired)}万円へ（現在価値）。家賃や教育費はそのままです。差額にも設定したインフレ率がかかります。`}
              {option.id === "later" && `${settings.retireAge}歳退職と${option.settings.retireAge}歳退職を比較します。給与が止まる年や退職金の受取年など、退職に連動する項目も移ります。入力済みの年金見込額は据え置きます。`}
              {option.id === "return" && `退職後の利回りを年${settings.retireReturnRate}%から年${option.settings.retireReturnRate}%へ。毎年一定の仮定で、暴落や成功確率を表すものではありません。`}
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-right tabular-nums">
                <caption className="mb-1 text-left text-xs text-zinc-600">主な年の年末資産（単位：万円、差額＝変更後−基準）</caption>
                <thead><tr className="border-b border-zinc-200"><th scope="col" className="text-left">年齢</th><th scope="col">基準</th><th scope="col">変更後</th><th scope="col">差額</th></tr></thead>
                <tbody>{base.rows.map((row, i) => {
                  if (!ages.has(row.age)) return null;
                  const changed = comparison.rows[i].endAssets;
                  const diff = changed - row.endAssets;
                  return <tr key={row.age} className="border-b border-zinc-100">
                    <th scope="row" className="py-2 text-left">{row.age}歳</th>
                    <td>{man(row.endAssets)}</td><td>{man(changed)}</td><td>{diff > 0 ? "+" : ""}{man(diff)}</td>
                  </tr>;
                })}</tbody>
              </table>
            </div>
            <p className="mt-3 font-medium">退職後に年末資産が初めて0円以下になる年：基準は{depletion(base.depletionAge)}、変更後は{depletion(comparison.depletionAge)}。</p>
          </div>
        </>
      ) : <p className="mt-3">現在の条件では比較できる項目がありません。入力欄の前提を一つ変えて再計算してください。</p>}
      <p className="mt-2 text-xs leading-relaxed text-zinc-600">マイナスは、その年末までに資金がいくら足りないかを示します。借入利息は計算しません。
        {settings.withdrawalMode === "percent" && "定率取り崩しでは残高とともに使える金額も変わるため、固定の生活費を減らす比較は対象外です。"}
        {!example && <>{" "}<Link href="/guide/kakei-minaoshi#fixed-cost-case" className="underline">月5,000円で残高は何年変わる？ 計算例を読む</Link></>}
      </p>
    </section>
  );
}
