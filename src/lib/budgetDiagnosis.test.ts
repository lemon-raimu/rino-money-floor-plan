import { describe, expect, it } from "vitest";
import { diagnoseBudget } from "./budgetDiagnosis";

describe("diagnoseBudget", () => {
  it("marks fixed costs under 30 percent as having room", () => {
    const result = diagnoseBudget({
      income: 300000,
      fixedCosts: { rent: 70000 },
      livingCosts: {},
      savings: 20000,
      reserve: 30000,
      nisa: 10000
    });

    expect(result.fixedCostRatio).toBeCloseTo(0.2333, 4);
    expect(result.fixedCostStatus).toBe("余白あり");
  });

  it("marks fixed costs from 30 to under 45 percent as caution", () => {
    const result = diagnoseBudget({
      income: 300000,
      fixedCosts: { rent: 120000 },
      livingCosts: {},
      savings: 20000,
      reserve: 30000,
      nisa: 10000
    });

    expect(result.fixedCostStatus).toBe("やや注意");
  });

  it("marks fixed costs at 45 percent or above as too wide", () => {
    const result = diagnoseBudget({
      income: 300000,
      fixedCosts: { rent: 135000 },
      livingCosts: {},
      savings: 20000,
      reserve: 30000,
      nisa: 10000
    });

    expect(result.fixedCostStatus).toBe("固定費の廊下が広すぎる可能性");
  });

  it("calculates savings rate from savings plus NISA amount", () => {
    const result = diagnoseBudget({
      income: 300000,
      fixedCosts: { rent: 70000 },
      livingCosts: {},
      savings: 45000,
      reserve: 30000,
      nisa: 15000
    });

    expect(result.savingsRate).toBeCloseTo(0.2, 4);
    expect(result.savingsStatus).toBe("かなり整っている");
  });

  it("prioritizes rebuilding the foundation when monthly cash flow is negative", () => {
    const result = diagnoseBudget({
      income: 220000,
      fixedCosts: { rent: 90000 },
      livingCosts: { food: 90000, daily: 40000 },
      savings: 20000,
      reserve: 10000,
      nisa: 10000
    });

    expect(result.monthlyBalance).toBe(-40000);
    expect(result.nisaReadiness).toBe("今はNISAより先に、家計の土台を整える時期です");
  });

  it("asks to prepare an emergency room when reserve is too small", () => {
    const result = diagnoseBudget({
      income: 300000,
      fixedCosts: { rent: 80000 },
      livingCosts: { food: 60000 },
      savings: 25000,
      reserve: 0,
      nisa: 10000
    });

    expect(result.monthlyBalance).toBe(125000);
    expect(result.nisaReadiness).toBe("投資の窓を開ける前に、避難場所を整えましょう");
  });

  it("allows NISA preparation when there is surplus and reserve", () => {
    const result = diagnoseBudget({
      income: 300000,
      fixedCosts: { rent: 80000 },
      livingCosts: { food: 60000 },
      savings: 25000,
      reserve: 30000,
      nisa: 10000
    });

    expect(result.nisaReadiness).toBe("無理のない範囲でNISAの窓を開ける準備ができています");
  });
});
