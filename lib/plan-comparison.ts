import { DEFAULT_SETTINGS, retiredBudgetStartAge, type FireSettings } from "./forecast";

type PlanChange = "living" | "later" | "return";
type Alternative = { id: PlanChange; label: string; settings: FireSettings };

export function comparisonOptions(s: FireSettings): Alternative[] {
  const options: Alternative[] = [];
  if (s.withdrawalMode === "expense" && s.monthlyLivingRetired >= 5_000 && retiredBudgetStartAge(s) <= s.lifeAge) {
    options.push({ id: "living", label: "退職後の生活費を月5,000円減らす",
      settings: { ...s, monthlyLivingRetired: s.monthlyLivingRetired - 5_000 } });
  }
  if (s.currentAge < s.retireAge && s.retireAge < s.lifeAge) {
    options.push({ id: "later", label: "本人の退職を1年遅らせる",
      settings: { ...s, retireAge: s.retireAge + 1 } });
  }
  if (s.retireReturnRate - 1 >= -100) {
    options.push({ id: "return", label: "退職後の利回りを1ポイント下げる",
      settings: { ...s, retireReturnRate: Number((s.retireReturnRate - 1).toFixed(4)) } });
  }
  return options;
}

// 明細を手計算できるように、この教材では利回り・インフレをどちらも0%とする。
export const FIXED_COST_CASE: FireSettings = {
  ...DEFAULT_SETTINGS,
  currentAge: 60, retireAge: 60, lifeAge: 90, currentAssets: 19_000_000,
  monthlyLivingRetired: 125_000, monthlyHousingRetired: 75_000, otherAnnualRetired: 0,
  pensionStartAge: 65, pensionAnnual: 1_200_000,
  returnRate: 0, retireReturnRate: 0, inflationRate: 0,
};
