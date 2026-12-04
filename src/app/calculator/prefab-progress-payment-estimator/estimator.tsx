"use client";

import { useMemo, useState } from "react";
import {
  DEFAULT_INPUTS,
  estimate,
  validate,
  type EstimatorInputs,
} from "./calc";

type Raw = Record<keyof EstimatorInputs, string>;

const numberFormat = new Intl.NumberFormat("en-AU");
const currency = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
  maximumFractionDigits: 0,
});

function toRaw(v: EstimatorInputs): Raw {
  return {
    landValue: numberFormat.format(v.landValue),
    landDebt: numberFormat.format(v.landDebt),
    contractPrice: numberFormat.format(v.contractPrice),
    offsitePct: numberFormat.format(v.offsitePct),
    onsiteOnlyPct: numberFormat.format(v.onsiteOnlyPct),
    contractCapPct: numberFormat.format(v.contractCapPct),
    landEquityCapPct: numberFormat.format(v.landEquityCapPct),
  };
}

const fieldClasses =
  "w-full bg-fynx-black border border-fynx-input-border px-4 py-3 text-sm text-fynx-text placeholder:text-fynx-text-muted focus:border-fynx-gold focus-visible:outline-2 focus-visible:outline-fynx-gold focus-visible:outline-offset-2 transition-colors";
const labelClasses =
  "block text-xs font-display font-semibold uppercase tracking-wider text-fynx-text-muted mb-2";
const buttonClasses =
  "min-h-[44px] px-4 py-2 text-sm font-display font-semibold border border-fynx-input-border text-fynx-text hover:border-fynx-gold transition-colors focus-visible:outline-2 focus-visible:outline-fynx-gold focus-visible:outline-offset-2";
const legendClasses = "font-display text-lg font-semibold text-fynx-text mb-4";

export function PrefabProgressPaymentEstimator() {
  const [raw, setRaw] = useState<Raw>(() => toRaw(DEFAULT_INPUTS));

  const { values, errors } = useMemo(() => validate(raw), [raw]);
  const result = useMemo(() => (values ? estimate(values) : null), [values]);

  function setField(key: keyof EstimatorInputs, value: string) {
    setRaw((prev) => ({ ...prev, [key]: value }));
  }

  function renderField(
    key: keyof EstimatorInputs,
    label: string,
    hint: string,
    prefix?: string,
  ) {
    const id = `est-${key}`;
    const error = errors[key];
    return (
      <div key={key}>
        <label htmlFor={id} className={labelClasses}>
          {label}
        </label>
        <div className="relative">
          {prefix ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-fynx-text-muted"
            >
              {prefix}
            </span>
          ) : null}
          <input
            id={id}
            name={key}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={raw[key]}
            onChange={(e) => setField(key, e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-hint ${id}-error` : `${id}-hint`}
            className={`${fieldClasses}${prefix ? " pl-8" : ""}`}
          />
        </div>
        <p id={`${id}-hint`} className="mt-1 text-xs text-fynx-text-muted">
          {hint}
        </p>
        {error ? (
          <p id={`${id}-error`} className="mt-1 text-xs text-fynx-error">
            {error}
          </p>
        ) : null}
      </div>
    );
  }

  const limitedText = {
    contract: "Limited by the % of contract cap.",
    "land-equity": "Limited by the % of land equity cap.",
    "offsite-cost": "The cap covers all payments due before delivery.",
  } as const;

  function differenceText(d: number) {
    if (d > 0) return `Scenario B needs ${currency.format(d)} less`;
    if (d < 0) return `Scenario A needs ${currency.format(-d)} less`;
    return "No difference";
  }

  const rowClasses = "flex items-baseline justify-between gap-4 py-2 border-b border-fynx-border";

  return (
    <div className="border border-fynx-border bg-fynx-surface p-6 md:p-8">
      <div className="space-y-8">
        <fieldset className="space-y-5">
          <legend className={legendClasses}>Your land and build</legend>
          {renderField("landValue", "Land value", "Estimated value of your land.", "$")}
          {renderField(
            "landDebt",
            "Amount owing on the land",
            "Enter 0 if the land is owned outright.",
            "$",
          )}
          {renderField(
            "contractPrice",
            "Prefab build contract price",
            "The total price in your manufacturer's contract.",
            "$",
          )}
          {renderField(
            "offsitePct",
            "Share of the contract paid before delivery (%)",
            "Example value. Use the total of the payments your manufacturer's contract asks for before the home reaches your site.",
          )}
        </fieldset>

        <fieldset className="space-y-5">
          <legend className={legendClasses}>Scenario A: lender funds on-site stages only</legend>
          {renderField(
            "onsiteOnlyPct",
            "Funding available before delivery (% of contract)",
            "0% means the lender releases nothing until the home is on your land.",
          )}
        </fieldset>

        <fieldset className="space-y-5">
          <legend className={legendClasses}>Scenario B: lender funds during off-site construction</legend>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className={buttonClasses}
              onClick={() =>
                setRaw((prev) => ({ ...prev, contractCapPct: "60", landEquityCapPct: "120" }))
              }
            >
              CommBank: other manufacturers (60% / 120%)
            </button>
            <button
              type="button"
              className={buttonClasses}
              onClick={() =>
                setRaw((prev) => ({ ...prev, contractCapPct: "80", landEquityCapPct: "150" }))
              }
            >
              CommBank Assessed Manufacturer (80% / 150%)
            </button>
          </div>
          <p className="text-xs text-fynx-text-muted">
            Preset figures are from CommBank&apos;s prefab home loan page, checked 4 December 2026.
            CommBank states the lower-of test for Assessed Manufacturers; for other manufacturers
            its page says 60% of the build contract price or 120% of the land equity. Policies
            change, so confirm with the lender.{" "}
            <a
              href="https://www.commbank.com.au/home-loans/prefab-homes.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-fynx-gold underline focus-visible:outline-2 focus-visible:outline-fynx-gold focus-visible:outline-offset-2"
            >
              CommBank prefab home loans
            </a>
          </p>
          {renderField(
            "contractCapPct",
            "Cap as % of build contract price",
            "The estimator applies the lower of the two caps.",
          )}
          {renderField(
            "landEquityCapPct",
            "Cap as % of land equity",
            "Land equity is land value less the amount owing.",
          )}
        </fieldset>

        <div className="border-t border-fynx-border pt-6">
          <h2 className="font-display text-xl font-semibold text-fynx-text mb-4">
            Illustrative estimate
          </h2>
          {result ? (
            <div className="space-y-6">
              <dl>
                <div className={rowClasses}>
                  <dt className="text-sm text-fynx-text-secondary">Land equity</dt>
                  <dd className="text-sm font-semibold text-fynx-text">
                    {currency.format(result.landEquity)}
                  </dd>
                </div>
                <div className={rowClasses}>
                  <dt className="text-sm text-fynx-text-secondary">Payments due before delivery</dt>
                  <dd className="text-sm font-semibold text-fynx-text">
                    {currency.format(result.offsiteCost)}
                  </dd>
                </div>
              </dl>

              <div>
                <h3 className="font-display text-base font-semibold text-fynx-text mb-2">
                  Scenario A: on-site stages only
                </h3>
                <dl>
                  <div className={rowClasses}>
                    <dt className="text-sm text-fynx-text-secondary">Lender funds before delivery</dt>
                    <dd className="text-sm font-semibold text-fynx-text">
                      {currency.format(result.onsiteOnly.lenderFunds)}
                    </dd>
                  </div>
                  <div className={rowClasses}>
                    <dt className="text-sm text-fynx-text-secondary">You fund before delivery</dt>
                    <dd className="text-sm font-semibold text-fynx-text">
                      {currency.format(result.onsiteOnly.youFund)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-fynx-text mb-2">
                  Scenario B: off-site construction funded
                </h3>
                <dl>
                  <div className={rowClasses}>
                    <dt className="text-sm text-fynx-text-secondary">Lender funds before delivery</dt>
                    <dd className="text-sm font-semibold text-fynx-text">
                      {currency.format(result.offsiteFunding.lenderFunds)}
                    </dd>
                  </div>
                  <div className={rowClasses}>
                    <dt className="text-sm text-fynx-text-secondary">You fund before delivery</dt>
                    <dd className="text-sm font-semibold text-fynx-text">
                      {currency.format(result.offsiteFunding.youFund)}
                    </dd>
                  </div>
                </dl>
                <p className="mt-2 text-xs text-fynx-text-muted">
                  {limitedText[result.offsiteFunding.limitedBy]}
                </p>
              </div>

              <div className="border border-fynx-border bg-fynx-dark p-4">
                <p className="text-xs font-display font-semibold uppercase tracking-wider text-fynx-text-muted">
                  Difference in cash you fund before delivery
                </p>
                <p aria-live="polite" className="mt-1 text-lg font-display font-semibold text-fynx-gold">
                  {differenceText(result.difference)}
                </p>
              </div>
            </div>
          ) : (
            <p aria-live="polite" className="text-sm text-fynx-text-secondary">
              Fix the highlighted fields to see an estimate.
            </p>
          )}
          <p className="mt-4 text-xs text-fynx-text-muted">
            Illustrative estimate only, not a quote, offer or approval. It ignores borrowing
            capacity, deposit rules, fees, interest and valuations.
          </p>
        </div>

        <div>
          <button type="button" className={buttonClasses} onClick={() => setRaw(toRaw(DEFAULT_INPUTS))}>
            Reset to example values
          </button>
        </div>
      </div>
    </div>
  );
}
