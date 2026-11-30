import { strict as assert } from "node:assert";
import { test } from "node:test";
import { pensionBridge } from "../lib/pension-bridge";
import { ENTRANCE_FEE, SCHOOL_ANNUAL_AVERAGE, TUITION_PER_YEAR } from "../lib/education";
import { monthlyHousingAtAge } from "../lib/housing";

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
