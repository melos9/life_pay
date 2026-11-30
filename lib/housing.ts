type HousingBudget = {
  housingType: "持ち家" | "賃貸";
  housingEndAge: number;
  monthlyHousing: number;
  monthlyHousingMaintenance: number;
  monthlyHousingRetired: number;
};

/** 現在価値の月額。ローン最終年は返済額を計上し、その翌年から維持費に替える。 */
export function monthlyHousingAtAge(s: HousingBudget, age: number, retiredExpenses: boolean) {
  if (s.housingType === "持ち家") {
    return age <= s.housingEndAge ? s.monthlyHousing : s.monthlyHousingMaintenance;
  }
  return retiredExpenses ? s.monthlyHousingRetired : s.monthlyHousing;
}
