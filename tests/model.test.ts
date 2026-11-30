import { strict as assert } from "node:assert";
import { test } from "node:test";
import { pensionBridge } from "../lib/pension-bridge";
import { ENTRANCE_FEE, SCHOOL_ANNUAL_AVERAGE, TUITION_PER_YEAR } from "../lib/education";
import { monthlyHousingAtAge } from "../lib/housing";
import { DEFAULT_SETTINGS, simulate } from "../lib/forecast";
import { comparisonOptions, FIXED_COST_CASE } from "../lib/plan-comparison";

test("年金開始年を空白期間に含めず、有限の副収入と受給後の年間不足を分ける", () => {
  assert.deepEqual(pensionBridge(60, 65, 25, 5, 200), {
    years: 5, withoutSide: 15_000_000, withSide: 12_000_000, afterPensionPerYear: 1_000_000,
  });
  assert.equal(pensionBridge(64, 65, 25, 5, 200).withSide, 2_400_000);
});

test("受給開始済みの期間は0年、副収入・年金の黒字は別の期間に繰り越さない", () => {
  assert.deepEqual(pensionBridge(68, 65, 25, 5, 200), {
    years: 0, withoutSide: 0, withSide: 0, afterPensionPerYear: 1_000_000,
  });
  assert.deepEqual(pensionBridge(60, 65, 10.25, 11, 130), {
    years: 5, withoutSide: 6_150_000, withSide: 0, afterPensionPerYear: 0,
  });
});

test("小中高の入学金は初年へ振り替え、在学期間の学費に二重加算しない", () => {
  for (const [stage, years] of [["小学校", 6], ["中学校", 3], ["高校", 3]] as const) {
    for (const school of ["公立", "私立"] as const) {
      const total = TUITION_PER_YEAR[stage][school] * years + ENTRANCE_FEE[stage][school];
      assert.ok(Math.abs(total - SCHOOL_ANNUAL_AVERAGE[stage][school] * years) <= 1);
    }
  }
});

test("持ち家は退職しても完済年まで返済額、賃貸は退職後予算の家賃に切替", () => {
  const owner = { housingType: "持ち家", housingEndAge: 65, monthlyHousing: 100_000,
    monthlyHousingMaintenance: 20_000, monthlyHousingRetired: 75_000 } as const;
  assert.equal(monthlyHousingAtAge(owner, 60, true), 100_000);
  assert.equal(monthlyHousingAtAge(owner, 65, true), 100_000);
  assert.equal(monthlyHousingAtAge(owner, 66, false), 20_000);
  const tenant = { ...owner, housingType: "賃貸" } as const;
  assert.equal(monthlyHousingAtAge(tenant, 66, false), 100_000);
  assert.equal(monthlyHousingAtAge(tenant, 66, true), 75_000);
});

test("記事の家計で年金前後の差額と最初の資金不足年を手計算できる", () => {
  const base = simulate(FIXED_COST_CASE);
  const changed = simulate(comparisonOptions(FIXED_COST_CASE).find((o) => o.id === "living")!.settings);
  for (const [age, before, after] of [
    [64, 7_000_000, 7_300_000], [65, 5_800_000, 6_160_000],
    [70, -200_000, 460_000], [71, -1_400_000, -680_000],
  ]) {
    assert.equal(base.rows.find((row) => row.age === age)?.endAssets, before);
    assert.equal(changed.rows.find((row) => row.age === age)?.endAssets, after);
  }
  assert.deepEqual([base.depletionAge, changed.depletionAge], [70, 71]);
});

test("元の入力を変えず一つの前提だけを比較し、使えない条件は提示しない", () => {
  const snapshot = structuredClone(DEFAULT_SETTINGS);
  const options = comparisonOptions(DEFAULT_SETTINGS);
  assert.deepEqual(options.map((o) => o.id), ["living", "later", "return"]);
  const [living, later, lowerReturn] = options;
  assert.deepEqual(living.settings, { ...snapshot, monthlyLivingRetired: 85_000 });
  assert.deepEqual(later.settings, { ...snapshot, retireAge: 61 });
  assert.deepEqual(lowerReturn.settings, { ...snapshot, retireReturnRate: 2 });
  assert.deepEqual(DEFAULT_SETTINGS, snapshot);

  assert.ok(!comparisonOptions(FIXED_COST_CASE).some((o) => o.id === "later"));
  assert.ok(!comparisonOptions({ ...snapshot, lifeAge: snapshot.retireAge }).some((o) => o.id === "later"));
  assert.ok(!comparisonOptions({ ...snapshot, withdrawalMode: "percent" }).some((o) => o.id === "living"));
  assert.ok(!comparisonOptions({ ...snapshot, monthlyLivingRetired: 4_999 }).some((o) => o.id === "living"));
});

test("夫婦とも退職した年から初めて支出差が生じ、切替前に試算が終わる世帯には提示しない", () => {
  const s = { ...FIXED_COST_CASE, retirementExpenseTiming: "allRetired" as const,
    spouse: { ...FIXED_COST_CASE.spouse, enabled: true, marryAtSelfAge: 60, ageAtMarry: 55, retireAge: 65 } };
  const base = simulate(s);
  const changed = simulate(comparisonOptions(s).find((o) => o.id === "living")!.settings);
  const diffs = changed.rows.map((row, i) => row.endAssets - base.rows[i].endAssets);
  assert.deepEqual(diffs.slice(0, 10), Array(10).fill(0));
  assert.equal(diffs[10], 60_000);
  assert.ok(!comparisonOptions({ ...s, lifeAge: 69 }).some((o) => o.id === "living"));
});
