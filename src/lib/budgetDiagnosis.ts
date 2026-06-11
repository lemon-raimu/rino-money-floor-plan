export type MoneyMap = Record<string, number>;

export type BudgetInput = {
  income: number;
  fixedCosts: MoneyMap;
  livingCosts: MoneyMap;
  savings: number;
  reserve: number;
  nisa: number;
};

export type DiagnosisResult = {
  fixedCostTotal: number;
  livingCostTotal: number;
  plannedTotal: number;
  monthlyBalance: number;
  fixedCostRatio: number;
  savingsRate: number;
  fixedCostStatus: string;
  savingsStatus: string;
  nisaReadiness: string;
  summary: string;
};

const sumMoney = (items: MoneyMap) =>
  Object.values(items).reduce((total, value) => total + sanitizeNumber(value), 0);

const sanitizeNumber = (value: number) => {
  if (!Number.isFinite(value) || value < 0) {
    return 0;
  }

  return value;
};

const ratio = (value: number, income: number) => {
  const safeIncome = sanitizeNumber(income);
  if (safeIncome === 0) {
    return 0;
  }

  return value / safeIncome;
};

const getFixedCostStatus = (fixedCostRatio: number) => {
  if (fixedCostRatio < 0.3) {
    return "余白あり";
  }

  if (fixedCostRatio < 0.45) {
    return "やや注意";
  }

  return "固定費の廊下が広すぎる可能性";
};

const getSavingsStatus = (savingsRate: number) => {
  if (savingsRate < 0.1) {
    return "貯金の収納を作る段階";
  }

  if (savingsRate < 0.2) {
    return "良い流れ";
  }

  return "かなり整っている";
};

const getNisaReadiness = (
  monthlyBalance: number,
  reserve: number,
  fixedCostTotal: number,
  livingCostTotal: number
) => {
  if (monthlyBalance < 0) {
    return "今はNISAより先に、家計の土台を整える時期です";
  }

  const monthlyBaseline = fixedCostTotal + livingCostTotal;
  const reserveIsLow = sanitizeNumber(reserve) <= 0 || sanitizeNumber(reserve) < monthlyBaseline * 0.1;

  if (reserveIsLow) {
    return "投資の窓を開ける前に、避難場所を整えましょう";
  }

  return "無理のない範囲でNISAの窓を開ける準備ができています";
};

const buildSummary = (
  fixedCostStatus: string,
  savingsStatus: string,
  nisaReadiness: string,
  monthlyBalance: number
) => {
  if (monthlyBalance < 0) {
    return "玄関から入ったお金より、各部屋へ流れるお金が少し多くなっています。まずは廊下と暮らしの部屋を見直して、安心して歩ける動線を整えましょう。";
  }

  return `固定費の廊下は「${fixedCostStatus}」、貯金の収納は「${savingsStatus}」です。${nisaReadiness} 人生にも、間取りがある。今月の余白を見ながら、無理なく整えていきましょう。`;
};

export const diagnoseBudget = (input: BudgetInput): DiagnosisResult => {
  const income = sanitizeNumber(input.income);
  const fixedCostTotal = sumMoney(input.fixedCosts);
  const livingCostTotal = sumMoney(input.livingCosts);
  const savings = sanitizeNumber(input.savings);
  const reserve = sanitizeNumber(input.reserve);
  const nisa = sanitizeNumber(input.nisa);
  const plannedTotal = fixedCostTotal + livingCostTotal + savings + reserve + nisa;
  const monthlyBalance = income - plannedTotal;
  const fixedCostRatio = ratio(fixedCostTotal, income);
  const savingsRate = ratio(savings + nisa, income);
  const fixedCostStatus = getFixedCostStatus(fixedCostRatio);
  const savingsStatus = getSavingsStatus(savingsRate);
  const nisaReadiness = getNisaReadiness(monthlyBalance, reserve, fixedCostTotal, livingCostTotal);

  return {
    fixedCostTotal,
    livingCostTotal,
    plannedTotal,
    monthlyBalance,
    fixedCostRatio,
    savingsRate,
    fixedCostStatus,
    savingsStatus,
    nisaReadiness,
    summary: buildSummary(fixedCostStatus, savingsStatus, nisaReadiness, monthlyBalance)
  };
};
