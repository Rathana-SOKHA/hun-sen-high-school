"use client";

import { useState } from "react";

type DonationPurpose = {
  title: string;
  description: string;
};

export function DonationChooser({ purposes }: { purposes: DonationPurpose[] }) {
  const [selectedPurpose, setSelectedPurpose] = useState(purposes[0]?.title ?? "");
  const [amount, setAmount] = useState("10");
  const [currency, setCurrency] = useState<"USD" | "KHR">("USD");
  const numericAmount = Number(amount);
  const amountLabel =
    amount.trim() && Number.isFinite(numericAmount) && numericAmount > 0
      ? `${currency} ${numericAmount.toLocaleString("en-US")}`
      : "Enter an amount greater than zero";

  function changeCurrency(nextCurrency: "USD" | "KHR") {
    setCurrency(nextCurrency);
    setAmount(nextCurrency === "USD" ? "10" : "10000");
  }

  return (
    <div className="donation-chooser">
      <div className="donation-purpose-grid" role="group" aria-label="Select a donation purpose">
        {purposes.map((purpose, index) => (
          <button
            className={`donation-purpose-option${selectedPurpose === purpose.title ? " selected" : ""}`}
            key={purpose.title}
            type="button"
            aria-pressed={selectedPurpose === purpose.title}
            onClick={() => setSelectedPurpose(purpose.title)}
          >
            <span className="donation-purpose-number">0{index + 1}</span>
            <strong>{purpose.title}</strong>
            <span>{purpose.description}</span>
          </button>
        ))}
      </div>

      <div className="donation-selection">
        <div className="donation-amount-control">
          <label htmlFor="donation-amount">Example contribution amount</label>
          <div className="donation-amount-fields">
            <input
              id="donation-amount"
              type="number"
              min="1"
              step={currency === "USD" ? "0.01" : "1"}
              inputMode="decimal"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
            <label className="sr-only" htmlFor="donation-currency">Currency</label>
            <select
              id="donation-currency"
              value={currency}
              onChange={(event) => changeCurrency(event.target.value === "KHR" ? "KHR" : "USD")}
            >
              <option value="USD">USD</option>
              <option value="KHR">KHR</option>
            </select>
          </div>
          <p>This is a preview only; set or confirm the amount in your banking app.</p>
        </div>
        <div className="donation-selection-summary" aria-live="polite">
          <span>Example donation selection</span>
          <strong>{amountLabel}</strong>
          <p>{selectedPurpose || "Choose a donation purpose"}</p>
        </div>
      </div>
    </div>
  );
}
