/** 金額の入力単位は万円。結果は円。年金は開始年から、副収入はその前年まで。 */
export function pensionBridge(
  retireAge: number, pensionAge: number, monthlySpend: number,
  monthlySideIncome: number, annualPension: number,
) {
  const years = Math.max(0, pensionAge - retireAge);
  const annualSpend = Math.round(monthlySpend * 10_000) * 12;
  const annualSide = Math.round(monthlySideIncome * 10_000) * 12;
  return {
    years,
    withoutSide: annualSpend * years,
    withSide: Math.max(0, annualSpend - annualSide) * years,
    afterPensionPerYear: Math.max(0, annualSpend - Math.round(annualPension * 10_000)),
  };
}
