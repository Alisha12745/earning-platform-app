import React, { useState } from "react";

const MIN_WITHDRAW = 50;
const MAX_WITHDRAW = 5000;

export default function WithdrawBox() {
  const [amount, setAmount] = useState<string>("50");
  const [message, setMessage] = useState<string>("");

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);

    if (Number.isNaN(num) || num < MIN_WITHDRAW) {
      setMessage(`کم از کم ود ڈرا ${MIN_WITHDRAW} روپے ہے۔`);
      return;
    }

    if (num > MAX_WITHDRAW) {
      setMessage(`زیادہ سے زیادہ ود ڈرا ${MAX_WITHDRAW} روپے ہے۔`);
      return;
    }

    setMessage(`ود ڈرا کی درخواست (${num} روپے) تیار ہے۔`);
  };

  return (
    <div style={{ maxWidth: 360, margin: "16px auto", padding: 16 }}>
      <h3>Withdraw</h3>
      <p>Min: {MIN_WITHDRAW} | Max: {MAX_WITHDRAW}</p>
      <form onSubmit={handleWithdraw}>
        <input
          type="number"
          min={MIN_WITHDRAW}
          max={MAX_WITHDRAW}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Withdraw</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
