import {
  ENTRANCE_FEE, GRAD_PER_YEAR, TUITION_PER_YEAR, UNIV_PER_YEAR,
  type SchoolType, type HighSchoolType, type UniversityType, type GraduateType,
} from "./education";
import { monthlyHousingAtAge } from "./housing";

export type ChildAgeInputMode = "currentAge" | "birthPlan";
export type LessonType =
  | "英会話"
  | "テニス"
  | "サッカー"
  | "ピアノ"
  | "スイミング"
  | "ダンス"
  | "プログラミング"
  | "その他";
export type ChildLivingStage = "未就学" | "小学生" | "中学生" | "高校生" | "大学生";

export interface ChildLesson {
  id: string;
  type: LessonType;
  name: string;
  monthlyCost: number;
  startAge: number;
  endAge: number;
}

export interface Child {
  id: string;
  name: string;
  /** 親が何歳のときに生まれた / 生まれる予定か */
  birthAtParentAge: number;
  /** UI表示用。すでにいる子は現在年齢、将来の子は予定時期で入力する。 */
  ageInputMode?: ChildAgeInputMode;
  elementary: SchoolType;
  juniorHigh: SchoolType;
  highSchool: HighSchoolType;
  university: UniversityType;
  graduate: GraduateType;
  /** 旧スキーマ互換。現在は cramStages を見る。 */
  cramSchool?: boolean;
  /** 各学期で塾に通わせるか */
  cramStages: {
    小学校低学年: boolean;
    小学校高学年: boolean;
    中学校: boolean;
    高校: boolean;
  };
  /** 子供本人にかかる生活費。親世帯の生活費とは独立して計上する。 */
  livingCosts: Record<ChildLivingStage, number>;
  /** 塾以外の習い事。複数登録でき、期間は子供の年齢で指定する。 */
  lessons: ChildLesson[];
}

interface Spouse {
  enabled: boolean;
  name: string;
  /** 0なら未婚 / 未来の年齢で出会う場合 marryAtSelfAge に未来の自分の年齢を入れる */
  marryAtSelfAge: number;
  /** 現在（または結婚時点）の配偶者年齢 */
  ageAtMarry: number;
  annualIncome: number;
  applyAnnualIncomeGrowth: boolean;
  annualIncomeGrowthRate: number;
  retireAge: number;
  pensionAnnual: number;
  pensionStartAge: number;
  hasKousei: boolean;
  workStartAge: number;
}

export interface FireSettings {
  currentAge: number;
  retireAge: number;
  lifeAge: number;
  currentAssets: number;
  annualIncome: number;
  applyAnnualIncomeGrowth: boolean;
  annualIncomeGrowthRate: number;
  monthlyLiving: number;
  housingType: "賃貸" | "持ち家";
  monthlyHousing: number;
  housingEndAge: number;
  /** 持ち家の住宅ローン完済後に発生する維持費（固定資産税・修繕積立等、月額・現在価値） */
  monthlyHousingMaintenance: number;
  monthlyLivingRetired: number;
  monthlyHousingRetired: number;
  /** サイドFIRE用：リタイア後の労働・事業収入など（年額・現在価値） */
  sideIncomeAnnual: number;
  applySideIncomeGrowth: boolean;
  sideIncomeGrowthRate: number;
  /** サイド収入をこの年齢まで継続すると仮定 */
  sideIncomeUntilAge: number;
  /** 退職時に一度だけ受け取る退職金（任意） */
  retirementBonus: number;
  otherAnnual: number;
  otherAnnualRetired: number;
  children: Child[];
  /** 取り崩しモード。expense=支出額ベース / percent=資産の一定割合（願望取り崩し率） */
  withdrawalMode: "expense" | "percent";
  withdrawalPercent: number;
  /** リタイア後支出を自分のリタイア時点で始めるか、夫婦両方のリタイア後に始めるか。 */
  retirementExpenseTiming: "self" | "allRetired";
  returnRate: number;
  inflationRate: number;
  pensionAnnual: number;
  pensionWorkStartAge: number;
  pensionKokuminMonthly: number;
  pensionKouseiMonthly: number;
  /** 厚生年金に加入していたか（会社員想定の自動算出に使用） */
  hasKousei: boolean;
  pensionStartAge: number;
  retireReturnRate: number;
  spouse: Spouse;
}

export const GRAD_DURATION: Record<GraduateType, number> = {
  進学しない: 0,
  国公立修士: 2,
  私立修士: 2,
  国公立博士: 5,
  私立博士: 5,
};
export const CRAM_PER_YEAR = {
  // 通塾を選んだ場合のモデル額。全児童・生徒の平均ではない。
  小学校低学年: 200_000, // 小1〜小3（週1〜2コマ程度）
  小学校高学年: 400_000, // 小4〜小6（中学受験を問わずの平均）
  中学校:      450_000, // 高校受験・定期試験対策
  高校:        550_000, // 大学受験講習
};

// 総務省「家計調査」（二人以上の世帯・子供のいる世帯の費目別支出）を参考に、
// 食費・衣類・日用品・通信・医療・おこづかい等を子供1人あたりに按分した月額目安。
// 教育費・住居費は別枠で計上するため、ここでは純粋に「子供本人の生活費」のみ。
// 大学生は自宅通学を想定（一人暮らしの家賃は『住居費』に加算）。
// 出典: https://www.stat.go.jp/data/kakei/
export const DEFAULT_CHILD_LIVING_COSTS: Record<ChildLivingStage, number> = {
  未就学: 30_000,
  小学生: 40_000,
  中学生: 50_000,
  高校生: 60_000,
  大学生: 90_000,
};

// 令和8年度の満額例（昭和31年4月2日以後生まれ）を月額から年換算。
const KOKUMIN_NENKIN_MONTHLY = 70_608;
export const KOKUMIN_NENKIN_FULL = KOKUMIN_NENKIN_MONTHLY * 12;

export const DEFAULT_SETTINGS: FireSettings = {
  currentAge: 30,
  retireAge: 60,
  lifeAge: 95,
  currentAssets: 1_000_000,
  annualIncome: 4_000_000,
  applyAnnualIncomeGrowth: false,
  annualIncomeGrowthRate: 1.0,
  monthlyLiving: 90_000,
  housingType: "賃貸",
  monthlyHousing: 75_000,
  housingEndAge: 60,
  monthlyHousingMaintenance: 20_000,
  monthlyLivingRetired: 90_000,
  monthlyHousingRetired: 75_000,
  sideIncomeAnnual: 0,
  applySideIncomeGrowth: false,
  sideIncomeGrowthRate: 0.0,
  sideIncomeUntilAge: 70,
  retirementBonus: 0,
  otherAnnual: 240_000,
  otherAnnualRetired: 240_000,
  children: [],
  withdrawalMode: "expense",
  withdrawalPercent: 4.0,
  retirementExpenseTiming: "self",
  returnRate: 4.0,
  inflationRate: 1.0,
  pensionAnnual: KOKUMIN_NENKIN_FULL,
  pensionWorkStartAge: 22,
  pensionKokuminMonthly: KOKUMIN_NENKIN_MONTHLY,
  pensionKouseiMonthly: 32_000,
  hasKousei: true,
  pensionStartAge: 65,
  retireReturnRate: 3.0,
  spouse: {
    enabled: false,
    name: "配偶者",
    marryAtSelfAge: 30,
    ageAtMarry: 30,
    annualIncome: 4_000_000,
    applyAnnualIncomeGrowth: false,
    annualIncomeGrowthRate: 1.0,
    retireAge: 60,
    pensionAnnual: KOKUMIN_NENKIN_FULL,
    pensionStartAge: 65,
    hasKousei: true,
    workStartAge: 22,
  },
};

/**
 * 退職所得に対する所得税・住民税・復興特別所得税の概算（円単位）。
 * 退職所得控除（勤続20年以下: 40万×年数（最低80万）／20年超: 800万+70万×(年数-20)）
 * を差し引いた額の1/2に累進税率（住民税10%・復興2.1%）を適用。
 */
function retirementIncomeTax(bonus: number, yearsWorked: number): number {
  if (bonus <= 0) return 0;
  const years = Math.max(1, Math.floor(yearsWorked));
  const deduction =
    years <= 20
      ? Math.max(800_000, 400_000 * years)
      : 8_000_000 + 700_000 * (years - 20);
  const taxableBase = Math.max(0, (bonus - deduction) * 0.5);
  let incomeTax = 0;
  if (taxableBase <= 1_950_000) incomeTax = taxableBase * 0.05;
  else if (taxableBase <= 3_300_000) incomeTax = taxableBase * 0.10 - 97_500;
  else if (taxableBase <= 6_950_000) incomeTax = taxableBase * 0.20 - 427_500;
  else if (taxableBase <= 9_000_000) incomeTax = taxableBase * 0.23 - 636_000;
  else if (taxableBase <= 18_000_000) incomeTax = taxableBase * 0.33 - 1_536_000;
  else if (taxableBase <= 40_000_000) incomeTax = taxableBase * 0.40 - 2_796_000;
  else incomeTax = taxableBase * 0.45 - 4_796_000;
  incomeTax = Math.max(0, incomeTax);
  const reconstructionTax = incomeTax * 0.021;
  const residentTax = taxableBase * 0.10;
  return Math.round(incomeTax + reconstructionTax + residentTax);
}

function retirementBonusAfterTax(bonus: number, yearsWorked: number): number {
  return Math.max(0, bonus - retirementIncomeTax(bonus, yearsWorked));
}

/**
 * 期中平均（半年コンベンション）で運用益を計上する。
 * 年初資産＋当年キャッシュフローの半分を当年平均運用残高とみなす。
 * 平均残高が負（既に枯渇）の場合は運用益0。
 */
function midYearInvestmentGain(
  startAssets: number,
  netCashflow: number,
  rate: number,
): number {
  const avg = startAssets + netCashflow * 0.5;
  return avg > 0 ? avg * rate : 0;
}

function growthFactor(enabled: boolean, ratePercent: number, years: number): number {
  if (!enabled) return 1;
  return Math.pow(1 + clampNumber(ratePercent) / 100, Math.max(0, years));
}

function childLivingStage(childAge: number): ChildLivingStage | null {
  if (childAge >= 0 && childAge <= 5) return "未就学";
  if (childAge >= 6 && childAge <= 11) return "小学生";
  if (childAge >= 12 && childAge <= 14) return "中学生";
  if (childAge >= 15 && childAge <= 17) return "高校生";
  if (childAge >= 18 && childAge <= 21) return "大学生";
  return null;
}

export function childLivingYearlyCost(child: Child, childAge: number): number {
  const stage = childLivingStage(childAge);
  if (!stage) return 0;
  return clampNumber(child.livingCosts?.[stage] ?? DEFAULT_CHILD_LIVING_COSTS[stage]) * 12;
}

export function childLessonsYearlyCost(
  child: Child,
  childAge: number,
): { total: number; labels: string[] } {
  let total = 0;
  const labels: string[] = [];
  for (const lesson of child.lessons ?? []) {
    const startAge = Math.floor(clampNumber(lesson.startAge, 0));
    const endAge = Math.floor(clampNumber(lesson.endAge, startAge));
    if (childAge < startAge || childAge > endAge) continue;
    const yearly = Math.max(0, clampNumber(lesson.monthlyCost)) * 12;
    if (yearly <= 0) continue;
    total += yearly;
    labels.push(lesson.name || lesson.type);
  }
  return { total, labels };
}

export function childYearlyCost(
  child: Child,
  childAge: number,
): { tuition: number; cram: number; entrance: number; stage: string } {
  let tuition = 0;
  let cram = 0;
  let entrance = 0;
  let stage = "";

  if (childAge >= 6 && childAge <= 11) {
    stage = "小学校";
    tuition = TUITION_PER_YEAR.小学校[child.elementary];
    if (childAge === 6) entrance = ENTRANCE_FEE.小学校[child.elementary];
    if (childAge <= 8 && child.cramStages.小学校低学年)
      cram = CRAM_PER_YEAR.小学校低学年;
    if (childAge >= 9 && child.cramStages.小学校高学年)
      cram = CRAM_PER_YEAR.小学校高学年;
  } else if (childAge >= 12 && childAge <= 14) {
    stage = "中学校";
    tuition = TUITION_PER_YEAR.中学校[child.juniorHigh];
    if (childAge === 12) entrance = ENTRANCE_FEE.中学校[child.juniorHigh];
    if (child.cramStages.中学校) cram = CRAM_PER_YEAR.中学校;
  } else if (childAge >= 15 && childAge <= 17 && child.highSchool !== "進学しない") {
    stage = "高校";
    tuition = TUITION_PER_YEAR.高校[child.highSchool];
    if (childAge === 15) entrance = ENTRANCE_FEE.高校[child.highSchool];
    if (child.cramStages.高校) cram = CRAM_PER_YEAR.高校;
  } else if (childAge >= 18 && childAge <= 21 && child.university !== "進学しない") {
    stage = "大学";
    tuition = UNIV_PER_YEAR[child.university];
    if (childAge === 18) entrance = ENTRANCE_FEE.大学[child.university];
  } else if (
    child.graduate !== "進学しない" &&
    childAge >= 22 &&
    childAge < 22 + GRAD_DURATION[child.graduate]
  ) {
    stage = child.graduate.includes("博士") ? "大学院(博士)" : "大学院(修士)";
    tuition = GRAD_PER_YEAR[child.graduate];
    if (childAge === 22) entrance = ENTRANCE_FEE.大学院[child.graduate];
  }

  return { tuition, cram, entrance, stage };
}

export interface YearRow {
  age: number;
  phase: "accumulation" | "retirement";
  income: number;
  expense: number;
  livingCost: number;
  housingCost: number;
  childEducationCost: number;
  childLivingCost: number;
  childLessonCost: number;
  childrenCost: number;
  otherCost: number;
  childrenDetail: string;
  pension: number;
  netCashflow: number;
  investmentGain: number;
  endAssets: number;
}

export interface SimulationResult {
  rows: YearRow[];
  fireAge: number | null;
  assetsAtEarlyRetirement: number | null;
  assetsAtRetirement: number;
  requiredAssetsAtRetirement: number;
  depletionAge: number | null;
  lastsToLifeAge: boolean;
  peakAssets: number;
}

export function clampNumber(v: number, fallback = 0): number {
  if (!Number.isFinite(v) || Number.isNaN(v)) return fallback;
  return v;
}

export function retiredBudgetStartAge(s: FireSettings, retireAge = s.retireAge): number {
  if (!s.spouse?.enabled || s.retirementExpenseTiming !== "allRetired") return retireAge;
  const current = Math.max(0, Math.floor(s.currentAge));
  const { marryAtSelfAge, ageAtMarry, retireAge: spouseRetireAge } = s.spouse;
  const togetherFrom = Math.max(current, Math.floor(clampNumber(marryAtSelfAge, current)));
  const yearsToSpouseRetirement = Math.max(0, Math.floor(clampNumber(spouseRetireAge, 60)) - Math.floor(clampNumber(ageAtMarry, 30)));
  return Math.max(retireAge, togetherFrom + yearsToSpouseRetirement);
}

export function simulate(s: FireSettings): SimulationResult {
  const rows: YearRow[] = [];
  const currentAge = Math.max(0, Math.floor(s.currentAge));
  const retireAge = Math.max(currentAge, Math.floor(s.retireAge));
  const lifeAge = Math.max(retireAge, Math.floor(s.lifeAge));
  const r = clampNumber(s.returnRate) / 100;
  const rRet = clampNumber(s.retireReturnRate) / 100;
  const inf = clampNumber(s.inflationRate) / 100;

  let assets = clampNumber(s.currentAssets);
  const income = clampNumber(s.annualIncome);
  const retirementBonus = Math.max(0, clampNumber(s.retirementBonus));
  const pension = clampNumber(s.pensionAnnual);
  const pensionStartAge = Math.floor(clampNumber(s.pensionStartAge, 65));

  // ===== \u914d\u5076\u8005 =====
  const sp = s.spouse;
  const spouseEnabled = !!sp?.enabled;
  const spouseMarryAtSelfAge = spouseEnabled
    ? Math.max(currentAge, Math.floor(clampNumber(sp.marryAtSelfAge, currentAge)))
    : Infinity;
  const spouseAgeAtMarry = spouseEnabled
    ? Math.floor(clampNumber(sp.ageAtMarry, 30))
    : 0;
  const spouseRetireAge = spouseEnabled
    ? Math.floor(clampNumber(sp.retireAge, 60))
    : 0;
  const spousePension = spouseEnabled
    ? clampNumber(sp.pensionAnnual)
    : 0;
  const spousePensionStartAge = spouseEnabled
    ? Math.floor(clampNumber(sp.pensionStartAge, 65))
    : 0;
  const spouseIncome = spouseEnabled ? clampNumber(sp.annualIncome) : 0;
  const retirementExpenseStartAge = retiredBudgetStartAge(s, retireAge);

  const baseLiving = clampNumber(s.monthlyLiving) * 12;
  const baseLivingRetired = clampNumber(s.monthlyLivingRetired) * 12;
  const baseOther = clampNumber(s.otherAnnual);
  const baseOtherRetired = clampNumber(s.otherAnnualRetired);
  const sideIncomeAnnual = clampNumber(s.sideIncomeAnnual);
  const sideIncomeUntilAge = Math.floor(clampNumber(s.sideIncomeUntilAge, lifeAge));
  const withdrawalRate = clampNumber(s.withdrawalPercent) / 100;
  const housingAt = (age: number, retiredExpenses: boolean, inflation: number) =>
    clampNumber(monthlyHousingAtAge(s, age, retiredExpenses)) * 12 *
    (s.housingType === "持ち家" ? inflation : 1);
  const yearsToRetireForCalc = Math.max(0, retirementExpenseStartAge - currentAge);
  const retireInflation = Math.pow(1 + inf, yearsToRetireForCalc);
  // 25倍は比較用。年次明細と同じく賃貸の家賃は名目固定。
  const requiredAssetsAtRetirementTarget =
    ((baseLivingRetired + baseOtherRetired) * retireInflation +
      housingAt(retirementExpenseStartAge, true, retireInflation)) * 25;

  const projectedFireAge = (() => {
    let projectedAssets = assets;

    const childTotalCostAtAge = (age: number, inflFactor: number) => {
      let total = 0;
      for (const child of s.children) {
        const childAge = age - child.birthAtParentAge;
        if (childAge < 0) continue;
        const cost = childYearlyCost(child, childAge);
        const lessons = childLessonsYearlyCost(child, childAge);
        total +=
          (cost.tuition +
            cost.cram +
            cost.entrance +
            childLivingYearlyCost(child, childAge) +
            lessons.total) *
          inflFactor;
      }
      return total;
    };

    const spouseCashflowAtAge = (age: number, yearsFromNow: number) => {
      let spouseYearIncome = 0;
      let spouseYearPension = 0;

      if (spouseEnabled && age >= spouseMarryAtSelfAge) {
        const spouseAge = spouseAgeAtMarry + (age - spouseMarryAtSelfAge);
        if (spouseAge < spouseRetireAge) {
          spouseYearIncome += spouseIncome * growthFactor(
            sp.applyAnnualIncomeGrowth,
            sp.annualIncomeGrowthRate,
            yearsFromNow,
          );
        }
        if (spouseAge >= spousePensionStartAge) {
          spouseYearPension += spousePension;
        }
      }

      return { spouseYearIncome, spouseYearPension };
    };

    const sideIncomeAtAge = (age: number, yearsFromNow: number) =>
      sideIncomeAnnual > 0 && age <= sideIncomeUntilAge
        ? sideIncomeAnnual * growthFactor(
          s.applySideIncomeGrowth,
          s.sideIncomeGrowthRate,
          yearsFromNow,
        )
        : 0;

    const assetsLastAfterFire = (fireStartAge: number, startingAssets: number) => {
      let retirementAssets = startingAssets;
      const candidateRetirementExpenseStartAge = retiredBudgetStartAge(s, fireStartAge);

      for (let age = fireStartAge; age <= lifeAge; age++) {
        const yearsFromNow = age - currentAge;
        const inflFactor = Math.pow(1 + inf, yearsFromNow);
        const usesRetiredExpense = age >= candidateRetirementExpenseStartAge;
        const spouseCashflow = spouseCashflowAtAge(age, yearsFromNow);
        const yearSide = sideIncomeAtAge(age, yearsFromNow);
        let yearIncome = yearSide + spouseCashflow.spouseYearIncome;
        let yearPension =
          (age >= pensionStartAge ? pension : 0) + spouseCashflow.spouseYearPension;
        const living =
          (usesRetiredExpense ? baseLivingRetired : baseLiving) * inflFactor;
        const housing = housingAt(age, usesRetiredExpense, inflFactor);
        const other = (usesRetiredExpense ? baseOtherRetired : baseOther) * inflFactor;
        const childrenCost = childTotalCostAtAge(age, inflFactor);
        let yearExpense = living + housing + other + childrenCost;

        if (usesRetiredExpense && s.withdrawalMode === "percent") {
          const targetSpend = Math.max(0, retirementAssets * withdrawalRate);
          const offset = yearSide + yearPension;
          const withdrawalAmount = Math.max(0, targetSpend - offset);
          yearExpense = withdrawalAmount + childrenCost;
          yearIncome = spouseCashflow.spouseYearIncome;
          yearPension = 0;
        }

        const netCashflow = yearIncome + yearPension - yearExpense;
        const investmentGain = midYearInvestmentGain(retirementAssets, netCashflow, rRet);
        retirementAssets = retirementAssets + netCashflow + investmentGain;

        if (retirementAssets <= 0) return false;
      }

      return retirementAssets > 0;
    };

    for (let age = currentAge; age < retireAge; age++) {
      if (assetsLastAfterFire(age, projectedAssets)) {
        return age;
      }

      const yearsFromNow = age - currentAge;
      const inflFactor = Math.pow(1 + inf, yearsFromNow);

      let projectedIncome = income * growthFactor(
        s.applyAnnualIncomeGrowth,
        s.annualIncomeGrowthRate,
        yearsFromNow,
      );
      const spouseCashflow = spouseCashflowAtAge(age, yearsFromNow);
      projectedIncome += spouseCashflow.spouseYearIncome + spouseCashflow.spouseYearPension;
      const projectedChildrenCost = childTotalCostAtAge(age, inflFactor);

      const projectedLiving = baseLiving * inflFactor;
      const projectedHousing = housingAt(age, false, inflFactor);
      const projectedOther = baseOther * inflFactor;
      const projectedNetCashflow =
        projectedIncome -
        (projectedLiving + projectedHousing + projectedOther + projectedChildrenCost);
      const projectedInvestmentGain = midYearInvestmentGain(
        projectedAssets,
        projectedNetCashflow,
        r,
      );
      projectedAssets = projectedAssets + projectedNetCashflow + projectedInvestmentGain;

    }

    return null;
  })();

  const fireAge: number | null = projectedFireAge;
  let depletionAge: number | null = null;
  let assetsAtRetirement = assets;
  let requiredAssetsAtRetirement = requiredAssetsAtRetirementTarget;
  let peakAssets = assets;

  for (let age = currentAge; age <= lifeAge; age++) {
    const phase: "accumulation" | "retirement" =
      age < retireAge ? "accumulation" : "retirement";

    const yearsFromNow = age - currentAge;
    const inflFactor = Math.pow(1 + inf, yearsFromNow);
    const usesRetiredExpense = age >= retirementExpenseStartAge;

    let yearIncome = 0;
    let yearPension = 0;

    if (phase === "accumulation") {
      yearIncome = income * growthFactor(
        s.applyAnnualIncomeGrowth,
        s.annualIncomeGrowthRate,
        yearsFromNow,
      );
    } else if (age >= pensionStartAge) {
      yearPension = pension;
    }

    // 退職金はリタイア年齢で一度だけ計上（任意）。入力は额面前提で、退職所得控除と累進税を適用した手取りを計上する。
    if (age === retireAge && retirementBonus > 0) {
      const yearsWorked = Math.max(1, retireAge - Math.floor(clampNumber(s.pensionWorkStartAge, 22)));
      yearIncome += retirementBonusAfterTax(retirementBonus, yearsWorked);
    }

    // サイドFIRE: リタイア後の継続収入（必要に応じて個別上昇率を適用）
    let yearSideIncome = 0;
    if (
      phase === "retirement" &&
      sideIncomeAnnual > 0 &&
      age <= sideIncomeUntilAge
    ) {
      yearSideIncome = sideIncomeAnnual * growthFactor(
        s.applySideIncomeGrowth,
        s.sideIncomeGrowthRate,
        yearsFromNow,
      );
      yearIncome += yearSideIncome;
    }

    // 配偶者の収入・年金（結婚成立後のみ反映）
    if (spouseEnabled && age >= spouseMarryAtSelfAge) {
      const spouseAge =
        spouseAgeAtMarry + (age - spouseMarryAtSelfAge);
      if (spouseAge < spouseRetireAge) {
        yearIncome += spouseIncome * growthFactor(
          sp.applyAnnualIncomeGrowth,
          sp.annualIncomeGrowthRate,
          yearsFromNow,
        );
      }
      if (spouseAge >= spousePensionStartAge) {
        yearPension += spousePension;
      }
    }

    const living =
      (usesRetiredExpense ? baseLivingRetired : baseLiving) * inflFactor;
    const housing = housingAt(age, usesRetiredExpense, inflFactor);
    const other = (usesRetiredExpense ? baseOtherRetired : baseOther) * inflFactor;

    let childrenCost = 0;
    let childEducationCost = 0;
    let childLivingCost = 0;
    let childLessonCost = 0;
    const detailParts: string[] = [];
    for (const child of s.children) {
      const childAge = age - child.birthAtParentAge;
      if (childAge < 0) continue;
      const cost = childYearlyCost(child, childAge);
      const lessons = childLessonsYearlyCost(child, childAge);
      const yearlyEducation = (cost.tuition + cost.cram + cost.entrance) * inflFactor;
      const yearlyChildLiving = childLivingYearlyCost(child, childAge) * inflFactor;
      const yearlyLessons = lessons.total * inflFactor;
      const yearly = yearlyEducation + yearlyChildLiving + yearlyLessons;
      if (yearly > 0) {
        childEducationCost += yearlyEducation;
        childLivingCost += yearlyChildLiving;
        childLessonCost += yearlyLessons;
        childrenCost += yearly;
        const tags: string[] = [];
        if (cost.stage) tags.push(cost.stage);
        if (cost.cram > 0) tags.push("塾");
        if (cost.entrance > 0) tags.push("入学金");
        if (yearlyChildLiving > 0) tags.push("生活費");
        if (lessons.labels.length > 0) tags.push(...lessons.labels);
        detailParts.push(
          `${child.name || "子"}(${childAge}歳:${tags.join("/")})`,
        );
      }
    }

    let yearExpense = living + housing + other + childrenCost;
    let withdrawalAmount = 0;
    if (phase === "retirement" && usesRetiredExpense && s.withdrawalMode === "percent") {
      // 資産の ○% を生活費・住居費・その他の取り崩し目標額とし、
      // 年金・サイド収入で補える分は取り崩しを減らす（4%ルールの快適スピンダウン考え方）。
      // 退職金は一時金なので取り崩し相殺には含めず、そのまま資産に加算される。
      const targetSpend = Math.max(0, assets * withdrawalRate);
      const offset = yearSideIncome + yearPension;
      withdrawalAmount = Math.max(0, targetSpend - offset);
      yearExpense = withdrawalAmount + childrenCost;
      // 相殺に使った収入は資産に辻さず、取り崩しをその分減らした扱いにする。
      yearIncome -= yearSideIncome;
      yearPension = 0;
    }

    const netCashflow = yearIncome + yearPension - yearExpense;
    const rate = phase === "accumulation" ? r : rRet;
    const investmentGain = midYearInvestmentGain(assets, netCashflow, rate);
    const endAssets = assets + netCashflow + investmentGain;

    rows.push({
      age,
      phase,
      income: yearIncome,
      expense: yearExpense,
      livingCost:
        phase === "retirement" && usesRetiredExpense && s.withdrawalMode === "percent"
          ? withdrawalAmount
          : living,
      housingCost:
        phase === "retirement" && usesRetiredExpense && s.withdrawalMode === "percent" ? 0 : housing,
      childEducationCost,
      childLivingCost,
      childLessonCost,
      childrenCost,
      otherCost:
        phase === "retirement" && usesRetiredExpense && s.withdrawalMode === "percent" ? 0 : other,
      childrenDetail: detailParts.join(" / "),
      pension: yearPension,
      netCashflow,
      investmentGain,
      endAssets,
    });

    if (age === retireAge - 1) {
      assetsAtRetirement = endAssets;
      requiredAssetsAtRetirement = requiredAssetsAtRetirementTarget;
    }

    if (depletionAge === null && endAssets <= 0 && phase === "retirement") {
      depletionAge = age;
    }

    if (endAssets > peakAssets) peakAssets = endAssets;

    assets = endAssets;
  }

  const lastRow = rows[rows.length - 1];
  const lastsToLifeAge = depletionAge === null && !!lastRow && lastRow.endAssets > 0;
  // 前倒し判定は退職年の給与を受け取る前（年初）に行う。
  const assetsAtEarlyRetirement = fireAge === null ? null
    : fireAge === currentAge ? s.currentAssets : rows[fireAge - currentAge - 1].endAssets;

  return {
    rows,
    fireAge,
    assetsAtEarlyRetirement,
    assetsAtRetirement,
    requiredAssetsAtRetirement,
    depletionAge,
    lastsToLifeAge,
    peakAssets,
  };
}
