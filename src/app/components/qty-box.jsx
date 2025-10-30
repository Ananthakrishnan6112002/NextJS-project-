"use client";
import { useState } from "react";

export default function QtyBox({ initial = 1, stock = 999 }) {
  const [qty, setQty] = useState(initial);
  const [price, setPrice] = useState(39.99);
  

  const dec = () => setQty(q => Math.max(1, q - 1));
  const inc = () => setQty(q => Math.min(stock, q + 1));

  return (
    <div className="inline-flex items-center rounded-md border border-gray-300">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={dec}
        className="h-8 w-8 grid place-items-center text-gray-600"
      >
        —
      </button>

      <div className="h-8 w-8 grid place-items-center text-black text-[13px]">
        {qty}
      </div>

      <button
        type="button"
        aria-label="Increase quantity"
        onClick={inc}
        className="h-8 w-8 grid place-items-center text-gray-600"
      >
        +
      </button>
    </div>
  );
}
