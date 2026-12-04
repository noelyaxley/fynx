import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DEFAULT_INPUTS, estimate, parseNumber, validate } from "./calc.ts";

const rawDefaults = {
  landValue: "$600,000",
  landDebt: "0",
  contractPrice: "350,000",
  offsitePct: "70",
  onsiteOnlyPct: "0",
  contractCapPct: "60",
  landEquityCapPct: "120",
};

describe("estimate", () => {
  it("computes the default example", () => {
    const r = estimate(DEFAULT_INPUTS);
    assert.equal(r.landEquity, 600000);
    assert.equal(r.offsiteCost, 245000);
    assert.equal(r.onsiteOnly.lenderFunds, 0);
    assert.equal(r.onsiteOnly.youFund, 245000);
    assert.equal(r.offsiteFunding.lenderFunds, 210000);
    assert.equal(r.offsiteFunding.youFund, 35000);
    assert.equal(r.offsiteFunding.limitedBy, "contract");
    assert.equal(r.difference, 210000);
  });

  it("is limited by land equity when equity cap is lower", () => {
    const r = estimate({ ...DEFAULT_INPUTS, landValue: 150000, landDebt: 0 });
    assert.equal(r.offsiteFunding.lenderFunds, 180000);
    assert.equal(r.offsiteFunding.youFund, 65000);
    assert.equal(r.offsiteFunding.limitedBy, "land-equity");
  });

  it("treats debt above value as zero equity", () => {
    const r = estimate({ ...DEFAULT_INPUTS, landValue: 100000, landDebt: 200000 });
    assert.equal(r.landEquity, 0);
    assert.equal(r.offsiteFunding.lenderFunds, 0);
    assert.equal(r.offsiteFunding.youFund, 245000);
  });

  it("reports offsite-cost when the cap covers everything", () => {
    const r = estimate({ ...DEFAULT_INPUTS, offsitePct: 10 });
    assert.equal(r.offsiteCost, 35000);
    assert.equal(r.offsiteFunding.lenderFunds, 35000);
    assert.equal(r.offsiteFunding.youFund, 0);
    assert.equal(r.offsiteFunding.limitedBy, "offsite-cost");
  });

  it("applies the CommBank-assessed preset", () => {
    const r = estimate({
      ...DEFAULT_INPUTS,
      landValue: 2000000,
      offsitePct: 100,
      contractCapPct: 80,
      landEquityCapPct: 150,
    });
    assert.equal(r.offsiteFunding.lenderFunds, 280000);
  });
});

describe("parseNumber", () => {
  it("strips currency formatting", () => {
    assert.equal(parseNumber("$1,200,000"), 1200000);
  });
  it("returns null for empty input", () => {
    assert.equal(parseNumber(""), null);
  });
});

describe("validate", () => {
  it("rejects a zero contract price", () => {
    const r = validate({ ...rawDefaults, contractPrice: "0" });
    assert.equal(r.values, null);
    assert.ok(r.errors.contractPrice);
  });
  it("rejects a percentage above 100", () => {
    const r = validate({ ...rawDefaults, offsitePct: "120" });
    assert.equal(r.values, null);
    assert.ok(r.errors.offsitePct);
  });
  it("accepts formatted values", () => {
    const r = validate(rawDefaults);
    assert.deepEqual(r.errors, {});
    assert.equal(r.values?.landValue, 600000);
  });
});
