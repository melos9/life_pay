export type SchoolType = "公立" | "私立";
export type HighSchoolType = SchoolType | "進学しない";
export type UniversityType = "国公立" | "私立文系" | "私立理系" | "進学しない";
export type GraduateType = "進学しない" | "国公立修士" | "私立修士" | "国公立博士" | "私立博士";

export const SCHOOL_COST_SOURCE = "https://www.mext.go.jp/b_menu/toukei/chousa03/gakushuuhi/kekka/k_detail/mext_00002.html";
export const NATIONAL_TUITION_SOURCE = "https://laws.e-gov.go.jp/law/416M60000080016";
export const STUDENT_COST_SOURCE = "https://www.jasso.go.jp/statistics/gakusei_chosa/index.html";

// 令和5年度「子供の学習費調査」訂正版（令和8年1月16日）、表1。
// 学校教育費＋学校給食費。高校は学校教育費のみ。学校外活動費は含めない。
export const SCHOOL_ANNUAL_AVERAGE = {
  小学校: { 公立: 74_336 + 35_774, 私立: 978_271 + 53_578 },
  中学校: { 公立: 150_761 + 35_671, 私立: 1_128_061 + 9_317 },
  高校: { 公立: 351_523, 私立: 832_650 },
};

// 小中高の入学時支出・私立の大学納付金は試算用の仮定。国公立の選択肢には国立の標準額を使用。
export const ENTRANCE_FEE = {
  小学校: { 公立: 0, 私立: 300_000 },
  中学校: { 公立: 0, 私立: 250_000 },
  高校: { 公立: 60_000, 私立: 200_000, 進学しない: 0 },
  大学: { 国公立: 282_000, 私立文系: 226_000, 私立理系: 251_000, 進学しない: 0 },
  大学院: { 進学しない: 0, 国公立修士: 282_000, 私立修士: 230_000, 国公立博士: 282_000, 私立博士: 230_000 },
};

// 入学時の費用も調査平均に含まれる。学年平均×在学年数のうち、
// モデルの入学金だけを初年に振り替え、総額に二重加算しない。
function recurringCost(stage: keyof typeof SCHOOL_ANNUAL_AVERAGE, years: number) {
  const average = SCHOOL_ANNUAL_AVERAGE[stage];
  const entry = ENTRANCE_FEE[stage];
  return {
    公立: Math.round(average.公立 - entry.公立 / years),
    私立: Math.round(average.私立 - entry.私立 / years),
  };
}

export const TUITION_PER_YEAR = {
  小学校: recurringCost("小学校", 6),
  中学校: recurringCost("中学校", 3),
  高校: { ...recurringCost("高校", 3), 進学しない: 0 },
};

export const UNIV_PER_YEAR: Record<UniversityType, number> = {
  国公立: 535_800, 私立文系: 960_000, 私立理系: 1_315_000, 進学しない: 0,
};

export const GRAD_PER_YEAR: Record<GraduateType, number> = {
  進学しない: 0, 国公立修士: UNIV_PER_YEAR.国公立, 私立修士: 900_000,
  国公立博士: UNIV_PER_YEAR.国公立, 私立博士: 900_000,
};
