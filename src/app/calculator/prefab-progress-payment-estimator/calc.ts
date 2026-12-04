export type EstimatorInputs = {
  landValue: number;
  landDebt: number;
  contractPrice: number;
  offsitePct: number;
  onsiteOnlyPct: number;
  contractCapPct: number;
  landEquityCapPct: number;
};

export type ScenarioResult = {
  lenderFunds: number;
  youFund: number;
  limitedBy: "contract" | "land-equity" | "offsite-cost";
};

export type EstimatorResult = {
  landEquity: number;
  offsiteCost: number;
  onsiteOnly: ScenarioResult;
  offsiteFunding: ScenarioResult;
  difference: number;
};

export const DEFAULT_INPUTS: EstimatorInputs = {
  landValue: 600000,
  landDebt: 0,
  contractPrice: 350000,
  offsitePct: 70,
  onsiteOnlyPct: 0,
  contractCapPct: 60,
  landEquityCapPct: 120,
};

const MONEY = { min: 0, max: 100_000_000 };
const PCT = { min: 0, max: 100 };

export const FIELD_LIMITS: Record<keyof EstimatorInputs, { min: number; max: number }> = {
  landValue: MONEY,
  landDebt: MONEY,
  contractPrice: MONEY,
  offsitePct: PCT,
  onsiteOnlyPct: PCT,
  contractCapPct: PCT,
  landEquityCapPct: { min: 0, max: 500 },
};

const MONEY_FIELDS: ReadonlyArray<keyof EstimatorInputs> = ["landValue", "landDebt", "contractPrice"];

export function parseNumber(raw: string): number | null {
  const cleaned = raw.replace(/[\s,$%]/g, "");
  if (cleaned === "") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export type FieldErrors = Partial<Record<keyof EstimatorInputs, string>>;

const fmtNum = new Intl.NumberFormat("en-AU");

export function validate(raw: Record<keyof EstimatorInputs, string>): {
  values: EstimatorInputs | null;
  errors: FieldErrors;
} {
  const errors: FieldErrors = {};
  const values = {} as EstimatorInputs;
  for (const key of Object.keys(FIELD_LIMITS) as Array<keyof EstimatorInputs>) {
    const n = parseNumber(raw[key] ?? "");
    const { min, max } = FIELD_LIMITS[key];
    if (n === null) {
      errors[key] = "Enter a number.";
      continue;
    }
    if (n < min || n > max) {
      const isMoney = MONEY_FIELDS.includes(key);
      const lo = isMoney ? `$${fmtNum.format(min)}` : fmtNum.format(min);
      const hi = isMoney ? `$${fmtNum.format(max)}` : fmtNum.format(max);
      errors[key] = `Enter a value between ${lo} and ${hi}.`;
      continue;
    }
    if (key === "contractPrice" && n <= 0) {
      errors[key] = "Enter a contract price above $0.";
      continue;
    }
    values[key] = n;
  }
  if (Object.keys(errors).length > 0) return { values: null, errors };
  return { values, errors };
}

export function estimate(i: EstimatorInputs): EstimatorResult {
  const landEquity = Math.max(0, i.landValue - i.landDebt);
  const offsiteCost = (i.contractPrice * i.offsitePct) / 100;

  const capA = (i.contractPrice * i.onsiteOnlyPct) / 100;
  const lenderA = Math.min(offsiteCost, capA);
  const onsiteOnly: ScenarioResult = {
    lenderFunds: lenderA,
    youFund: offsiteCost - lenderA,
    limitedBy: capA < offsiteCost ? "contract" : "offsite-cost",
  };

  const contractCap = (i.contractPrice * i.contractCapPct) / 100;
  const equityCap = (landEquity * i.landEquityCapPct) / 100;
  const capB = Math.min(contractCap, equityCap);
  const lenderB = Math.min(offsiteCost, capB);
  const offsiteFunding: ScenarioResult = {
    lenderFunds: lenderB,
    youFund: offsiteCost - lenderB,
    limitedBy:
      offsiteCost <= capB ? "offsite-cost" : contractCap <= equityCap ? "contract" : "land-equity",
  };

  return {
    landEquity,
    offsiteCost,
    onsiteOnly,
    offsiteFunding,
    difference: onsiteOnly.youFund - offsiteFunding.youFund,
  };
}
