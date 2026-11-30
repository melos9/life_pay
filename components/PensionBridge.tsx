"use client";

import { useState } from "react";
import { pensionBridge } from "@/lib/pension-bridge";

const example = { retire: "60", pension: "65", spend: "25", side: "5", annualPension: "200" };
const fields = [
  { key: "retire", label: "退職年齢（歳）", min: 18, max: 100, step: 1 },
  { key: "pension", label: "年金開始年齢（歳）", min: 60, max: 75, step: 1 },
  { key: "spend", label: "住居費を含む支出（万円／月）", min: 0, max: 1000, step: 0.01 },
  { key: "side", label: "年金開始前の手取り副収入（万円／月）", min: 0, max: 1000, step: 0.01 },
  { key: "annualPension", label: "受給後に生活に充てる年金（万円／年）", min: 0, max: 10000, step: 0.01 },
] as const;
const man = (yen: number) => `${(yen / 10_000).toLocaleString("ja-JP", { maximumFractionDigits: 2 })}万円`;

export function PensionBridge() {
  const [values, setValues] = useState(example);
  const invalid = fields.filter(({ key, min, max, step }) => {
    const n = Number(values[key]);
    return values[key].trim() === "" || !Number.isFinite(n) || n < min || n > max ||
      (step === 1 ? !Number.isInteger(n) : Math.abs(n * 100 - Math.round(n * 100)) > 1e-8);
  });
  const result = invalid.length === 0 ? pensionBridge(
    Number(values.retire), Number(values.pension), Number(values.spend),
    Number(values.side), Number(values.annualPension),
  ) : null;

  return (
    <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
      <fieldset>
        <legend className="font-semibold text-zinc-900">自分の条件に置き換える</legend>
        <p className="mt-1 text-xs text-zinc-600">金額は世帯の合計です。入力はこのページ内でのみ使い、保存しません。</p>
        <noscript><p>条件を変えるにはJavaScriptを有効にしてください。以下は記事の計算例の結果です。</p></noscript>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {fields.map(({ key, label, min, max, step }) => (
            <label key={key} className="text-sm text-zinc-700">
              {label}
              <input
                type="number" required min={min} max={max} step={step} value={values[key]}
                aria-invalid={invalid.some((field) => field.key === key)}
                onChange={(e) => setValues({ ...values, [key]: e.target.value })}
                className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 tabular-nums"
              />
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" aria-atomic="true" className="mt-4 border-t border-zinc-200 pt-4 text-sm">
        {result ? (
          <>
            <dl className="grid gap-3 sm:grid-cols-3">
              {[
                [`受給までの${result.years}年間（副収入なし）`, man(result.withoutSide)],
                [`同じ期間（入力した副収入あり）`, man(result.withSide)],
                ["受給開始後の年間不足額", `${man(result.afterPensionPerYear)}／年`],
              ].map(([label, amount]) => (
                <div key={label}>
                  <dt className="text-xs text-zinc-600">{label}</dt>
                  <dd className="mt-1 text-lg font-semibold tabular-nums">{amount}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-zinc-700">
              {result.years === 0
                ? "退職時点で年金の受給開始年齢に達しているので、年金を待つ期間はありません。"
                : `この期間に副収入で補えるのは合計${man(result.withoutSide - result.withSide)}です。`}
              不足のない期間は0円とし、黒字を次の期間に繰り越しません。
            </p>
          </>
        ) : invalid.map(({ key, label, min, max, step }) => (
          <p key={key} className="text-red-700">{label}は{min}〜{max}の{step === 1 ? "整数" : "数値（小数第2位まで）"}を入力してください。</p>
        ))}
      </div>
      <button type="button" onClick={() => setValues(example)} className="mt-3 text-sm underline underline-offset-2">
        記事の例に戻す
      </button>
    </div>
  );
}
