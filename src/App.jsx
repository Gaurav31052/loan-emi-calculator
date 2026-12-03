import React, { useMemo, useState } from "react";
import { Calculator, IndianRupee, Percent, CalendarDays, RotateCcw, Wallet, TrendingUp, Clock3 } from "lucide-react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
});

function calculateEMI(principal, annualRate, months) {
  if (annualRate === 0) return principal / months;
  const monthlyRate = annualRate / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, months);
  return principal * monthlyRate * factor / (factor - 1);
}

function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");
  const [tenureUnit, setTenureUnit] = useState("years");

  const parsedAmount = Number(amount);
  const parsedRate = Number(rate);
  const parsedTenure = Number(tenure);
  const months = tenureUnit === "years" ? parsedTenure * 12 : parsedTenure;

  const errors = {
    amount: amount.trim() === "" || !Number.isFinite(parsedAmount) || parsedAmount <= 0
      ? "Enter a loan amount greater than ₹0." : "",
    rate: rate.trim() === "" || !Number.isFinite(parsedRate) || parsedRate < 0 || parsedRate > 100
      ? "Enter an annual rate between 0% and 100%." : "",
    tenure: tenure.trim() === "" || !Number.isFinite(parsedTenure) || parsedTenure <= 0 ||
      !Number.isInteger(parsedTenure) || months > 600
      ? "Enter a whole number of months/years (maximum 50 years)." : ""
  };

  const valid = !errors.amount && !errors.rate && !errors.tenure;
  const result = useMemo(() => {
    if (!valid) return null;
    const emi = calculateEMI(parsedAmount, parsedRate, months);
    const total = emi * months;
    return { emi, totalInterest: total - parsedAmount, total, months };
  }, [valid, parsedAmount, parsedRate, months]);

  const reset = () => {
    setAmount("500000"); setRate("8.5"); setTenure("5"); setTenureUnit("years");
  };

  const format = (value) => currency.format(Math.round(value || 0));

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="EMI calculator home">
          <span className="brand-mark"><Calculator size={20} /></span>
          <span>Fin<span className="brand-accent">Calc</span></span>
        </a>
        <span className="top-note">Simple finance tools</span>
      </header>

      <section className="intro">
        <div className="eyebrow"><span className="eyebrow-dot" /> SMART LOAN PLANNING</div>
        <h1>Loan EMI <span>Calculator</span></h1>
        <p>Plan your monthly payments with clarity. Adjust the details below to see your repayment breakdown instantly.</p>
      </section>

      <section className="calculator-layout" aria-label="Loan EMI calculator">
        <div className="input-panel">
          <div className="panel-heading">
            <div><h2>Loan details</h2><p>Enter your loan information</p></div>
            <button className="reset-btn" onClick={reset} type="button"><RotateCcw size={15} /> Reset</button>
          </div>

          <div className="field">
            <label htmlFor="amount">Loan amount</label>
            <div className={`input-wrap ${errors.amount ? "has-error" : ""}`}>
              <IndianRupee size={18} className="field-icon" />
              <input id="amount" type="number" min="1" step="1000" inputMode="decimal"
                value={amount} onChange={e => setAmount(e.target.value)} placeholder="e.g. 500000"
                aria-invalid={!!errors.amount} aria-describedby="amount-error" />
              <span className="suffix">INR</span>
            </div>
            {errors.amount && <small className="error" id="amount-error">{errors.amount}</small>}
            <input className="range" aria-label="Loan amount slider" type="range" min="10000" max="10000000" step="10000"
              value={valid ? Math.min(10000000, Math.max(10000, parsedAmount)) : 10000}
              onChange={e => setAmount(e.target.value)} />
            <div className="range-labels"><span>₹10,000</span><span>₹1 Cr</span></div>
          </div>

          <div className="field">
            <label htmlFor="rate">Interest rate (per annum)</label>
            <div className={`input-wrap ${errors.rate ? "has-error" : ""}`}>
              <Percent size={18} className="field-icon" />
              <input id="rate" type="number" min="0" max="100" step="0.1" inputMode="decimal"
                value={rate} onChange={e => setRate(e.target.value)} placeholder="e.g. 8.5"
                aria-invalid={!!errors.rate} aria-describedby="rate-error" />
              <span className="suffix">% p.a.</span>
            </div>
            {errors.rate && <small className="error" id="rate-error">{errors.rate}</small>}
            <input className="range" aria-label="Interest rate slider" type="range" min="0" max="20" step="0.1"
              value={Number.isFinite(parsedRate) ? Math.min(20, Math.max(0, parsedRate)) : 0}
              onChange={e => setRate(e.target.value)} />
            <div className="range-labels"><span>0%</span><span>20%</span></div>
          </div>

          <div className="field">
            <label htmlFor="tenure">Loan tenure</label>
            <div className={`input-wrap tenure-wrap ${errors.tenure ? "has-error" : ""}`}>
              <CalendarDays size={18} className="field-icon" />
              <input id="tenure" type="number" min="1" step="1" inputMode="numeric"
                value={tenure} onChange={e => setTenure(e.target.value)} placeholder="e.g. 5"
                aria-invalid={!!errors.tenure} aria-describedby="tenure-error" />
              <select value={tenureUnit} onChange={e => setTenureUnit(e.target.value)} aria-label="Tenure unit">
                <option value="years">Years</option><option value="months">Months</option>
              </select>
            </div>
            {errors.tenure && <small className="error" id="tenure-error">{errors.tenure}</small>}
          </div>
          <div className="assurance"><span className="info-dot">i</span> Your inputs are used only in this calculator.</div>
        </div>

        <div className="result-panel">
          <div className="result-heading"><div><span className="result-kicker">YOUR ESTIMATED MONTHLY PAYMENT</span><h2>Monthly EMI</h2></div><span className="result-icon"><Wallet size={21} /></span></div>
          {valid && result ? (
            <>
              <div className="emi-value">{format(result.emi)}<span>/ month</span></div>
              <div className="result-divider" />
              <div className="breakdown">
                <div className="breakdown-row"><span><span className="legend principal" />Loan amount</span><strong>{format(parsedAmount)}</strong></div>
                <div className="breakdown-row"><span><span className="legend interest" />Total interest</span><strong>{format(result.totalInterest)}</strong></div>
                <div className="breakdown-row total-row"><span>Total repayment</span><strong>{format(result.total)}</strong></div>
              </div>
              <div className="visual-bar" role="img" aria-label={`Principal ${Math.round(parsedAmount / result.total * 100)} percent and interest ${Math.round(result.totalInterest / result.total * 100)} percent of total repayment`}>
                <div className="principal-bar" style={{ width: `${parsedAmount / result.total * 100}%` }} />
                <div className="interest-bar" style={{ width: `${result.totalInterest / result.total * 100}%` }} />
              </div>
              <div className="bar-labels"><span>Principal</span><span>Interest</span></div>
              <div className="mini-stats">
                <div><Clock3 size={16} /><span>Loan duration</span><strong>{result.months} months</strong></div>
                <div><TrendingUp size={16} /><span>Interest rate</span><strong>{parsedRate}% p.a.</strong></div>
              </div>
            </>
          ) : (
            <div className="invalid-state" role="status"><Calculator size={28} /><strong>Check your loan details</strong><span>Enter valid values to view your EMI breakdown.</span></div>
          )}
          <p className="disclaimer">This is an estimate for planning purposes. Your lender's actual EMI may vary based on fees, compounding, and loan terms.</p>
        </div>
      </section>
      <footer>© 2026 FinCalc <span>·</span> Made for smarter financial decisions</footer>
    </main>
  );
}

export default App;