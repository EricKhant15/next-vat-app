"use client";
import { useState } from "react";

export default function Home() {
  const [amount, setAmount] = useState("");
  const [vat, setVat] = useState(0);
  const VAT_RATE = 0.07; // 7% VAT example

  const calculateVAT = () => {
    if (!amount) return;
    setVat(parseFloat(amount) * VAT_RATE);
  };

  return (
    <main style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>VAT Calculator</h1>
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: "0.5rem", marginRight: "1rem" }}
      />
      <button onClick={calculateVAT} style={{ padding: "0.5rem" }}>
        Calculate VAT
      </button>
      {vat > 0 && (
        <p>
          VAT (7%): <strong>{vat.toFixed(2)}</strong>
        </p>
      )}
    </main>
  );
}
