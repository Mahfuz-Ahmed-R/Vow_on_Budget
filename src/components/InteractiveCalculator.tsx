"use client";
import { useState } from "react";

export function InteractiveCalculator({ type }: { type: string }) {
  const [income, setIncome] = useState(1450);
  const [needsPct, setNeedsPct] = useState(50);
  const [wantsPct, setWantsPct] = useState(30);
  const [goalAmount, setGoalAmount] = useState(1000);
  const [weeks, setWeeks] = useState(12);
  const [monthlyExpenses, setMonthlyExpenses] = useState(2100);
  const [monthsTarget, setMonthsTarget] = useState(3);
  const [debtTotal, setDebtTotal] = useState(3600);
  const [monthlyPayment, setMonthlyPayment] = useState(300);

  const savingsPct = Math.max(0, 100 - needsPct - wantsPct);
  const needsAmt = (income * needsPct) / 100;
  const wantsAmt = (income * wantsPct) / 100;
  const savingsAmt = (income * savingsPct) / 100;

  const weeklyTarget = weeks > 0 ? goalAmount / weeks : 0;
  const emergencyTarget = monthlyExpenses * monthsTarget;
  const debtMonths = monthlyPayment > 0 ? Math.ceil(debtTotal / monthlyPayment) : 0;

  return (
    <section className="tool-box" id="calculator" aria-label="Interactive Budget Calculator">
      <div className="tool-head">
        <h2>Interactive Calculator (Modelled Example)</h2>
        <button type="button" className="btn-secondary no-print" onClick={() => window.print()}>
          Print Result
        </button>
      </div>

      {type === "emergency-fund" ? (
        <div style={{ display: "grid", gap: "12px" }}>
          <label>
            Monthly Essential Expenses ($):
            <input
              type="number"
              min={0}
              value={monthlyExpenses}
              onChange={(e) => setMonthlyExpenses(Number(e.target.value) || 0)}
              style={{ display: "block", width: "100%", padding: "8px 10px", marginTop: "4px", border: "1px solid var(--line)" }}
            />
          </label>
          <label>
            Target Months of Coverage:
            <input
              type="number"
              min={1}
              max={12}
              value={monthsTarget}
              onChange={(e) => setMonthsTarget(Math.max(1, Number(e.target.value) || 1))}
              style={{ display: "block", width: "100%", padding: "8px 10px", marginTop: "4px", border: "1px solid var(--line)" }}
            />
          </label>
          <div className="facts-grid">
            <div className="fact-box">
              <span>Starter Goal (1 Month)</span>
              <strong>${monthlyExpenses.toLocaleString()}</strong>
            </div>
            <div className="fact-box">
              <span>Full Target ({monthsTarget} Months)</span>
              <strong>${emergencyTarget.toLocaleString()}</strong>
            </div>
          </div>
        </div>
      ) : type === "debt-payoff" ? (
        <div style={{ display: "grid", gap: "12px" }}>
          <label>
            Total Balance ($):
            <input
              type="number"
              min={0}
              value={debtTotal}
              onChange={(e) => setDebtTotal(Number(e.target.value) || 0)}
              style={{ display: "block", width: "100%", padding: "8px 10px", marginTop: "4px", border: "1px solid var(--line)" }}
            />
          </label>
          <label>
            Monthly Payment ($):
            <input
              type="number"
              min={1}
              value={monthlyPayment}
              onChange={(e) => setMonthlyPayment(Math.max(1, Number(e.target.value) || 1))}
              style={{ display: "block", width: "100%", padding: "8px 10px", marginTop: "4px", border: "1px solid var(--line)" }}
            />
          </label>
          <div className="facts-grid">
            <div className="fact-box">
              <span>Estimated Months (0% APR model)</span>
              <strong>{debtMonths} months</strong>
            </div>
            <div className="fact-box">
              <span>Total Principal</span>
              <strong>${debtTotal.toLocaleString()}</strong>
            </div>
          </div>
        </div>
      ) : type === "savings-challenge" ? (
        <div style={{ display: "grid", gap: "12px" }}>
          <label>
            Savings Goal ($):
            <input
              type="number"
              min={10}
              value={goalAmount}
              onChange={(e) => setGoalAmount(Number(e.target.value) || 0)}
              style={{ display: "block", width: "100%", padding: "8px 10px", marginTop: "4px", border: "1px solid var(--line)" }}
            />
          </label>
          <label>
            Number of Weeks:
            <input
              type="number"
              min={1}
              max={52}
              value={weeks}
              onChange={(e) => setWeeks(Math.max(1, Number(e.target.value) || 1))}
              style={{ display: "block", width: "100%", padding: "8px 10px", marginTop: "4px", border: "1px solid var(--line)" }}
            />
          </label>
          <div className="facts-grid">
            <div className="fact-box">
              <span>Weekly Transfer</span>
              <strong>${weeklyTarget.toFixed(2)}</strong>
            </div>
            <div className="fact-box">
              <span>Total Saved</span>
              <strong>${(weeklyTarget * weeks).toFixed(2)}</strong>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "12px" }}>
          <label>
            Take-Home Paycheck ($):
            <input
              type="number"
              min={0}
              value={income}
              onChange={(e) => setIncome(Number(e.target.value) || 0)}
              style={{ display: "block", width: "100%", padding: "8px 10px", marginTop: "4px", border: "1px solid var(--line)" }}
            />
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <label>
              Needs (%):
              <input
                type="number"
                min={0}
                max={100}
                value={needsPct}
                onChange={(e) => setNeedsPct(Math.min(100, Math.max(0, Number(e.target.value) || 0)))}
                style={{ display: "block", width: "100%", padding: "8px 10px", marginTop: "4px", border: "1px solid var(--line)" }}
              />
            </label>
            <label>
              Wants (%):
              <input
                type="number"
                min={0}
                max={100 - needsPct}
                value={wantsPct}
                onChange={(e) => setWantsPct(Math.min(100 - needsPct, Math.max(0, Number(e.target.value) || 0)))}
                style={{ display: "block", width: "100%", padding: "8px 10px", marginTop: "4px", border: "1px solid var(--line)" }}
              />
            </label>
          </div>
          <div className="facts-grid">
            <div className="fact-box">
              <span>Needs ({needsPct}%)</span>
              <strong>${needsAmt.toFixed(2)}</strong>
            </div>
            <div className="fact-box">
              <span>Wants ({wantsPct}%)</span>
              <strong>${wantsAmt.toFixed(2)}</strong>
            </div>
            <div className="fact-box">
              <span>Savings / Debt ({savingsPct}%)</span>
              <strong>${savingsAmt.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      )}
      <p style={{ fontSize: "0.84rem", color: "var(--muted)", marginBottom: 0 }}>
        Modelled arithmetic calculator for planning only. Adjust percentages to fit your actual bills.
      </p>
    </section>
  );
}
