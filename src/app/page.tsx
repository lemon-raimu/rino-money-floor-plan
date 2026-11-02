"use client";

import { ChangeEvent, useMemo, useState } from "react";
import { BudgetInput, MoneyMap, diagnoseBudget } from "@/lib/budgetDiagnosis";

type Category = {
  key: string;
  label: string;
  roomHint: string;
};

const fixedCategories: Category[] = [
  { key: "rent", label: "住居費", roomHint: "家賃・住宅ローン" },
  { key: "utilities", label: "水道光熱費", roomHint: "電気・ガス・水道" },
  { key: "communication", label: "通信費", roomHint: "スマホ・ネット" },
  { key: "insurance", label: "保険", roomHint: "生命・医療・損保" },
  { key: "subscriptions", label: "サブスク", roomHint: "定額サービス" },
  { key: "otherFixed", label: "その他固定費", roomHint: "毎月決まる支払い" }
];

const livingCategories: Category[] = [
  { key: "food", label: "食費", roomHint: "外食・自炊" },
  { key: "dailyGoods", label: "日用品", roomHint: "消耗品・生活雑貨" },
  { key: "transport", label: "交通費", roomHint: "電車・ガソリン" },
  { key: "medical", label: "医療・美容", roomHint: "通院・ケア" },
  { key: "leisure", label: "娯楽・交際", roomHint: "趣味・友人" },
  { key: "otherLiving", label: "その他生活費", roomHint: "変動する支払い" }
];

const initialFixedCosts: MoneyMap = {
  rent: 80000,
  utilities: 18000,
  communication: 12000,
  insurance: 8000,
  subscriptions: 5000,
  otherFixed: 0
};

const initialLivingCosts: MoneyMap = {
  food: 55000,
  dailyGoods: 15000,
  transport: 10000,
  medical: 8000,
  leisure: 18000,
  otherLiving: 0
};

const yenFormatter = new Intl.NumberFormat("ja-JP", {
  style: "currency",
  currency: "JPY",
  maximumFractionDigits: 0
});

const percentFormatter = new Intl.NumberFormat("ja-JP", {
  style: "percent",
  maximumFractionDigits: 1
});

const toNumber = (value: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
};

const formatYen = (value: number) => yenFormatter.format(Math.round(value));
const formatPercent = (value: number) => percentFormatter.format(value);

export default function Home() {
  const [income, setIncome] = useState(300000);
  const [fixedCosts, setFixedCosts] = useState<MoneyMap>(initialFixedCosts);
  const [livingCosts, setLivingCosts] = useState<MoneyMap>(initialLivingCosts);
  const [savings, setSavings] = useState(30000);
  const [reserve, setReserve] = useState(30000);
  const [nisa, setNisa] = useState(10000);

  const input: BudgetInput = useMemo(
    () => ({
      income,
      fixedCosts,
      livingCosts,
      savings,
      reserve,
      nisa
    }),
    [income, fixedCosts, livingCosts, savings, reserve, nisa]
  );

  const diagnosis = useMemo(() => diagnoseBudget(input), [input]);

  const handleMoneyMapChange =
    (setter: (value: MoneyMap) => void, current: MoneyMap, key: string) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      setter({
        ...current,
        [key]: toNumber(event.target.value)
      });
    };

  return (
    <main className="app-shell">
      <header className="brand-header">
        <div>
          <p className="eyebrow">Rino | 人生と間取りの研究家</p>
          <h1>Rino式「お金の間取り帳」</h1>
        </div>
        <p className="tagline">人生にも、間取りがある。</p>
      </header>

      <section className="workspace" aria-label="家計見直し入力と診断結果">
        <form className="input-panel">
          <section className="form-section">
            <div className="section-title">
              <span className="room-label">お金の玄関</span>
              <h2>月の手取り収入</h2>
            </div>
            <MoneyInput
              id="income"
              label="手取り収入"
              value={income}
              onChange={(event) => setIncome(toNumber(event.target.value))}
            />
          </section>

          <InputGroup
            title="毎月通る廊下"
            subtitle="固定費"
            categories={fixedCategories}
            values={fixedCosts}
            onChange={(key) => handleMoneyMapChange(setFixedCosts, fixedCosts, key)}
          />

          <InputGroup
            title="暮らしの部屋"
            subtitle="生活費"
            categories={livingCategories}
            values={livingCosts}
            onChange={(key) => handleMoneyMapChange(setLivingCosts, livingCosts, key)}
          />

          <section className="form-section">
            <div className="section-title">
              <span className="room-label">収納・避難場所・窓</span>
              <h2>貯金とNISA予定額</h2>
            </div>
            <div className="money-grid compact">
              <MoneyInput
                id="savings"
                label="貯金"
                value={savings}
                hint="守る収納"
                onChange={(event) => setSavings(toNumber(event.target.value))}
              />
              <MoneyInput
                id="reserve"
                label="予備費"
                value={reserve}
                hint="避難場所"
                onChange={(event) => setReserve(toNumber(event.target.value))}
              />
              <MoneyInput
                id="nisa"
                label="NISA予定額"
                value={nisa}
                hint="未来の窓"
                onChange={(event) => setNisa(toNumber(event.target.value))}
              />
            </div>
          </section>
        </form>

        <aside className="result-panel" aria-label="診断結果">
          <section className="floor-plan" aria-label="家計の間取り">
            <div className="plan-room entrance">
              <span>お金の玄関</span>
              <strong>{formatYen(income)}</strong>
            </div>
            <div className="plan-room hallway">
              <span>毎月通る廊下</span>
              <strong>{formatYen(diagnosis.fixedCostTotal)}</strong>
              <small>{formatPercent(diagnosis.fixedCostRatio)}</small>
            </div>
            <div className="plan-room living">
              <span>暮らしの部屋</span>
              <strong>{formatYen(diagnosis.livingCostTotal)}</strong>
            </div>
            <div className="plan-room storage">
              <span>守る収納</span>
              <strong>{formatYen(savings)}</strong>
            </div>
            <div className="plan-room shelter">
              <span>避難場所</span>
              <strong>{formatYen(reserve)}</strong>
            </div>
            <div className="plan-room window">
              <span>未来の窓</span>
              <strong>{formatYen(nisa)}</strong>
            </div>
          </section>

          <section className="diagnosis-box" id="diagnosis">
            <p className="eyebrow">Rino式診断</p>
            <h2>今月のお金の間取り</h2>
            <p className="diagnosis-copy">{diagnosis.summary}</p>

            <div className="metrics">
              <MetricCard label="固定費比率" value={formatPercent(diagnosis.fixedCostRatio)} note={diagnosis.fixedCostStatus} />
              <MetricCard label="貯蓄率" value={formatPercent(diagnosis.savingsRate)} note={diagnosis.savingsStatus} />
              <MetricCard label="月の余白" value={formatYen(diagnosis.monthlyBalance)} note="収入から予定支出を引いた額" />
            </div>

            <div className="nisa-note">
              <span>NISA準備度</span>
              <p>{diagnosis.nisaReadiness}</p>
            </div>
          </section>

          <section className="consultation">
            <h2>次に整える相談</h2>
            <p>
              固定費の廊下を細くしたい方、NISAを始める前に生活防衛費と毎月の余白を整えたい方へ向けた相談メニューは準備中です。
            </p>
            <div className="cta-row">
              <button type="button" disabled>
                家計見直し相談 準備中
              </button>
              <button type="button" disabled>
                NISA導入前の家計整理相談 準備中
              </button>
            </div>
          </section>
        </aside>
      </section>

      <a className="mobile-summary" href="#diagnosis" aria-label="診断結果へ移動">
        <span>
          <small>月の余白</small>
          <strong className={diagnosis.monthlyBalance < 0 ? "is-negative" : undefined}>
            {formatYen(diagnosis.monthlyBalance)}
          </strong>
        </span>
        <span>
          <small>固定費比率</small>
          <strong>{formatPercent(diagnosis.fixedCostRatio)}</strong>
        </span>
        <span>
          <small>貯蓄率</small>
          <strong>{formatPercent(diagnosis.savingsRate)}</strong>
        </span>
        <span className="mobile-summary-link">診断を見る ↓</span>
      </a>
    </main>
  );
}

function InputGroup({
  title,
  subtitle,
  categories,
  values,
  onChange
}: {
  title: string;
  subtitle: string;
  categories: Category[];
  values: MoneyMap;
  onChange: (key: string) => (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <section className="form-section">
      <div className="section-title">
        <span className="room-label">{title}</span>
        <h2>{subtitle}</h2>
      </div>
      <div className="money-grid">
        {categories.map((category) => (
          <MoneyInput
            key={category.key}
            id={category.key}
            label={category.label}
            value={values[category.key] ?? 0}
            hint={category.roomHint}
            onChange={onChange(category.key)}
          />
        ))}
      </div>
    </section>
  );
}

function MoneyInput({
  id,
  label,
  value,
  hint,
  onChange
}: {
  id: string;
  label: string;
  value: number;
  hint?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className="money-input" htmlFor={id}>
      <span>
        {label}
        {hint ? <small>{hint}</small> : null}
      </span>
      <input id={id} type="number" min="0" inputMode="numeric" value={value} onChange={onChange} />
    </label>
  );
}

function MetricCard({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}
